import { Inject, Injectable } from '@nestjs/common';
import { PrismaService } from '../../../database/prisma.service.js';
import {
  EmailVerificationTokenRepository,
  type NewOneTimeToken,
  type OneTimeTokenRecord,
  PasswordResetTokenRepository,
} from './one-time-token.repository.js';

const TOKEN_SELECT = { id: true, userId: true, expiresAt: true, usedAt: true, revokedAt: true } as const;

/** Điều kiện để một token còn dùng được; dùng trong câu UPDATE có điều kiện để chặn race. */
function usableTokenWhere(tokenId: string, now: Date) {
  return { id: tokenId, usedAt: null, revokedAt: null, expiresAt: { gt: now } };
}

@Injectable()
export class PrismaEmailVerificationTokenRepository extends EmailVerificationTokenRepository {
  constructor(@Inject(PrismaService) private readonly prisma: PrismaService) {
    super();
  }

  async replaceToken(input: NewOneTimeToken): Promise<void> {
    await this.prisma.$transaction([
      this.prisma.emailVerificationToken.updateMany({
        where: { userId: input.userId, usedAt: null, revokedAt: null },
        data: { revokedAt: input.now },
      }),
      this.prisma.emailVerificationToken.create({
        data: { userId: input.userId, tokenHash: input.tokenHash, expiresAt: input.expiresAt },
      }),
    ]);
  }

  findByHash(tokenHash: string): Promise<OneTimeTokenRecord | null> {
    return this.prisma.emailVerificationToken.findUnique({ where: { tokenHash }, select: TOKEN_SELECT });
  }

  consumeAndVerifyUser(tokenId: string, now: Date): Promise<boolean> {
    return this.prisma.$transaction(async (tx) => {
      const consumed = await tx.emailVerificationToken.updateManyAndReturn({
        where: usableTokenWhere(tokenId, now),
        data: { usedAt: now },
        select: { userId: true },
      });
      const token = consumed[0];
      if (!token) return false;

      await tx.user.updateMany({
        where: { id: token.userId, status: 'PENDING_VERIFICATION', deletedAt: null },
        data: { status: 'ACTIVE', emailVerifiedAt: now },
      });
      return true;
    });
  }
}

@Injectable()
export class PrismaPasswordResetTokenRepository extends PasswordResetTokenRepository {
  constructor(@Inject(PrismaService) private readonly prisma: PrismaService) {
    super();
  }

  async replaceToken(input: NewOneTimeToken): Promise<void> {
    await this.prisma.$transaction([
      this.prisma.passwordResetToken.updateMany({
        where: { userId: input.userId, usedAt: null, revokedAt: null },
        data: { revokedAt: input.now },
      }),
      this.prisma.passwordResetToken.create({
        data: { userId: input.userId, tokenHash: input.tokenHash, expiresAt: input.expiresAt },
      }),
    ]);
  }

  findByHash(tokenHash: string): Promise<OneTimeTokenRecord | null> {
    return this.prisma.passwordResetToken.findUnique({ where: { tokenHash }, select: TOKEN_SELECT });
  }

  consumeAndResetPassword(tokenId: string, passwordHash: string, now: Date): Promise<boolean> {
    return this.prisma.$transaction(async (tx) => {
      const consumed = await tx.passwordResetToken.updateManyAndReturn({
        where: usableTokenWhere(tokenId, now),
        data: { usedAt: now },
        select: { userId: true },
      });
      const token = consumed[0];
      if (!token) return false;

      await tx.user.update({ where: { id: token.userId }, data: { passwordHash } });
      await tx.passwordResetToken.updateMany({
        where: { userId: token.userId, usedAt: null, revokedAt: null },
        data: { revokedAt: now },
      });
      await tx.session.updateMany({
        where: { userId: token.userId, revokedAt: null },
        data: { revokedAt: now, revokedReason: 'PASSWORD_RESET' },
      });
      return true;
    });
  }
}
