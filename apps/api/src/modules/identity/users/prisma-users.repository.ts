import { Inject, Injectable } from '@nestjs/common';
import { PrismaService } from '../../../database/prisma.service.js';
import { Prisma } from '../../../generated/prisma/client.js';
import { isRoleCode, PUBLIC_REGISTRATION_ROLE } from '../roles/role-codes.js';
import type { UserAccount } from './user.types.js';
import { type NewPendingMember, UsersRepository } from './users.repository.js';

const USER_INCLUDE = {
  profile: { select: { displayName: true } },
  roles: {
    select: {
      role: { select: { code: true, permissions: { select: { permission: { select: { code: true } } } } } },
    },
  },
} satisfies Prisma.UserInclude;

type UserWithRelations = Prisma.UserGetPayload<{ include: typeof USER_INCLUDE }>;

function toUserAccount(user: UserWithRelations): UserAccount {
  return {
    id: user.id,
    email: user.email,
    normalizedEmail: user.normalizedEmail,
    passwordHash: user.passwordHash,
    status: user.status,
    emailVerifiedAt: user.emailVerifiedAt,
    lastLoginAt: user.lastLoginAt,
    displayName: user.profile?.displayName ?? '',
    roles: user.roles.map(({ role }) => role.code).filter(isRoleCode),
    permissions: [
      ...new Set(user.roles.flatMap(({ role }) => role.permissions.map(({ permission }) => permission.code))),
    ].sort(),
  };
}

function isUniqueViolation(error: unknown): boolean {
  return error instanceof Prisma.PrismaClientKnownRequestError && error.code === 'P2002';
}

@Injectable()
export class PrismaUsersRepository extends UsersRepository {
  constructor(@Inject(PrismaService) private readonly prisma: PrismaService) {
    super();
  }

  async findByNormalizedEmail(normalizedEmail: string): Promise<UserAccount | null> {
    const user = await this.prisma.user.findFirst({
      where: { normalizedEmail, deletedAt: null },
      include: USER_INCLUDE,
    });
    return user ? toUserAccount(user) : null;
  }

  async findById(id: string): Promise<UserAccount | null> {
    const user = await this.prisma.user.findFirst({ where: { id, deletedAt: null }, include: USER_INCLUDE });
    return user ? toUserAccount(user) : null;
  }

  async createPendingMember(input: NewPendingMember): Promise<UserAccount | null> {
    try {
      const user = await this.prisma.$transaction(async (tx) => {
        // Role MEMBER được seed trong migration identity_auth.
        const memberRole = await tx.role.findUniqueOrThrow({ where: { code: PUBLIC_REGISTRATION_ROLE } });
        return tx.user.create({
          data: {
            email: input.email,
            normalizedEmail: input.normalizedEmail,
            passwordHash: input.passwordHash,
            status: 'PENDING_VERIFICATION',
            profile: { create: { displayName: input.displayName } },
            roles: { create: { roleId: memberRole.id } },
            emailVerificationTokens: {
              create: { tokenHash: input.verificationToken.tokenHash, expiresAt: input.verificationToken.expiresAt },
            },
          },
          include: USER_INCLUDE,
        });
      });
      return toUserAccount(user);
    } catch (error) {
      // Trùng normalized_email (kể cả khi hai request chạy đồng thời) được xử lý như "đã tồn tại".
      if (isUniqueViolation(error)) return null;
      throw error;
    }
  }

  async recordLogin(userId: string, at: Date): Promise<void> {
    await this.prisma.user.update({ where: { id: userId }, data: { lastLoginAt: at } });
  }
}
