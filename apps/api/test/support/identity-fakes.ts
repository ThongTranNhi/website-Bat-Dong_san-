import { randomUUID } from 'node:crypto';
import type { RoleCode } from '../../src/modules/identity/roles/role-codes.js';
import { RolesRepository, type RoleWithPermissions } from '../../src/modules/identity/roles/roles.repository.js';
import type { SessionRecord, SessionRevokeReason } from '../../src/modules/identity/sessions/session.types.js';
import {
  type NewSession,
  type SessionRotation,
  SessionsRepository,
} from '../../src/modules/identity/sessions/sessions.repository.js';
import { Clock } from '../../src/modules/identity/shared/clock.js';
import { type AuthEmail, EmailSender } from '../../src/modules/identity/shared/email-sender.js';
import { SecurityAuditLog, type SecurityEvent } from '../../src/modules/identity/shared/security-audit.js';
import type { UserAccount, UserStatus } from '../../src/modules/identity/users/user.types.js';
import { type NewPendingMember, UsersRepository } from '../../src/modules/identity/users/users.repository.js';
import {
  EmailVerificationTokenRepository,
  type NewOneTimeToken,
  type OneTimeTokenRecord,
  PasswordResetTokenRepository,
} from '../../src/modules/identity/verification/one-time-token.repository.js';

// Test double in-memory cho các port của Identity. Mô phỏng đúng các ràng buộc mà bản Prisma
// phải đảm bảo: email duy nhất, token dùng một lần, rotate có điều kiện. Không chạm database.

interface StoredToken extends OneTimeTokenRecord {
  tokenHash: string;
}

export class FakeClock extends Clock {
  constructor(private current = new Date('2026-11-28T00:00:00.000Z')) {
    super();
  }

  now(): Date {
    return new Date(this.current);
  }

  advanceMinutes(minutes: number): void {
    this.current = new Date(this.current.getTime() + minutes * 60_000);
  }

  advanceDays(days: number): void {
    this.advanceMinutes(days * 24 * 60);
  }
}

export class InMemoryIdentityStore {
  readonly users = new Map<string, UserAccount>();
  readonly sessions = new Map<string, SessionRecord>();
  readonly verificationTokens = new Map<string, StoredToken>();
  readonly resetTokens = new Map<string, StoredToken>();

  /** Thêm user trực tiếp (ví dụ nhân viên, admin) cho test phân quyền. */
  seedUser(input: Partial<UserAccount> & { email: string; passwordHash: string }): UserAccount {
    const user: UserAccount = {
      id: randomUUID(),
      normalizedEmail: input.email.toLowerCase(),
      status: 'ACTIVE' as UserStatus,
      emailVerifiedAt: new Date('2026-01-01T00:00:00.000Z'),
      lastLoginAt: null,
      displayName: 'Seeded user',
      roles: ['MEMBER'] as RoleCode[],
      permissions: [],
      ...input,
    };
    this.users.set(user.id, user);
    return user;
  }

  setStatus(userId: string, status: UserStatus): void {
    const user = this.users.get(userId);
    if (user) this.users.set(userId, { ...user, status });
  }
}

function copy<T extends object>(value: T): T {
  return structuredClone(value);
}

export class InMemoryUsersRepository extends UsersRepository {
  constructor(private readonly store: InMemoryIdentityStore) {
    super();
  }

  async findByNormalizedEmail(normalizedEmail: string): Promise<UserAccount | null> {
    const user = [...this.store.users.values()].find((candidate) => candidate.normalizedEmail === normalizedEmail);
    return user ? copy(user) : null;
  }

  async findById(id: string): Promise<UserAccount | null> {
    const user = this.store.users.get(id);
    return user ? copy(user) : null;
  }

  async createPendingMember(input: NewPendingMember): Promise<UserAccount | null> {
    if (await this.findByNormalizedEmail(input.normalizedEmail)) return null;
    const user: UserAccount = {
      id: randomUUID(),
      email: input.email,
      normalizedEmail: input.normalizedEmail,
      passwordHash: input.passwordHash,
      status: 'PENDING_VERIFICATION',
      emailVerifiedAt: null,
      lastLoginAt: null,
      displayName: input.displayName,
      roles: ['MEMBER'],
      permissions: [],
    };
    this.store.users.set(user.id, user);
    const tokenId = randomUUID();
    this.store.verificationTokens.set(tokenId, {
      id: tokenId,
      userId: user.id,
      tokenHash: input.verificationToken.tokenHash,
      expiresAt: input.verificationToken.expiresAt,
      usedAt: null,
      revokedAt: null,
    });
    return copy(user);
  }

  async recordLogin(userId: string, at: Date): Promise<void> {
    const user = this.store.users.get(userId);
    if (user) user.lastLoginAt = at;
  }
}

export class InMemorySessionsRepository extends SessionsRepository {
  constructor(private readonly store: InMemoryIdentityStore) {
    super();
  }

  async create(input: NewSession): Promise<SessionRecord> {
    const session: SessionRecord = {
      id: randomUUID(),
      userId: input.userId,
      refreshTokenHash: input.refreshTokenHash,
      tokenFamily: input.tokenFamily,
      userAgent: input.userAgent,
      ipAddress: input.ipAddress,
      lastUsedAt: input.now,
      expiresAt: input.expiresAt,
      revokedAt: null,
      revokedReason: null,
      createdAt: input.now,
    };
    this.store.sessions.set(session.id, session);
    return copy(session);
  }

  async findById(id: string): Promise<SessionRecord | null> {
    const session = this.store.sessions.get(id);
    return session ? copy(session) : null;
  }

  async findByRefreshTokenHash(refreshTokenHash: string): Promise<SessionRecord | null> {
    const session = [...this.store.sessions.values()].find((candidate) => candidate.refreshTokenHash === refreshTokenHash);
    return session ? copy(session) : null;
  }

  async rotate(currentSessionId: string, next: SessionRotation): Promise<SessionRecord | null> {
    const current = this.store.sessions.get(currentSessionId);
    if (!current || current.revokedAt) return null;
    current.revokedAt = next.now;
    current.revokedReason = 'ROTATED';
    return this.create({
      userId: current.userId,
      tokenFamily: current.tokenFamily,
      refreshTokenHash: next.refreshTokenHash,
      expiresAt: next.expiresAt,
      userAgent: next.userAgent,
      ipAddress: next.ipAddress,
      now: next.now,
    });
  }

  private revokeWhere(predicate: (session: SessionRecord) => boolean, reason: SessionRevokeReason, now: Date): number {
    let count = 0;
    for (const session of this.store.sessions.values()) {
      if (!session.revokedAt && predicate(session)) {
        session.revokedAt = now;
        session.revokedReason = reason;
        count += 1;
      }
    }
    return count;
  }

  async revokeFamily(tokenFamily: string, reason: SessionRevokeReason, now: Date): Promise<number> {
    return this.revokeWhere((session) => session.tokenFamily === tokenFamily, reason, now);
  }

  async revokeAllForUser(userId: string, reason: SessionRevokeReason, now: Date): Promise<number> {
    return this.revokeWhere((session) => session.userId === userId, reason, now);
  }

  async listActiveForUser(userId: string, now: Date): Promise<SessionRecord[]> {
    return [...this.store.sessions.values()]
      .filter((session) => session.userId === userId && !session.revokedAt && session.expiresAt > now)
      .map(copy);
  }
}

function replaceToken(tokens: Map<string, StoredToken>, input: NewOneTimeToken): void {
  for (const token of tokens.values()) {
    if (token.userId === input.userId && !token.usedAt && !token.revokedAt) token.revokedAt = input.now;
  }
  const id = randomUUID();
  tokens.set(id, { id, userId: input.userId, tokenHash: input.tokenHash, expiresAt: input.expiresAt, usedAt: null, revokedAt: null });
}

function findByHash(tokens: Map<string, StoredToken>, tokenHash: string): OneTimeTokenRecord | null {
  const token = [...tokens.values()].find((candidate) => candidate.tokenHash === tokenHash);
  if (!token) return null;
  const { tokenHash: _hash, ...record } = token;
  return copy(record);
}

/** Đánh dấu token đã dùng nếu còn hợp lệ; trả token nếu thành công. */
function consume(tokens: Map<string, StoredToken>, tokenId: string, now: Date): StoredToken | null {
  const token = tokens.get(tokenId);
  if (!token || token.usedAt || token.revokedAt || token.expiresAt <= now) return null;
  token.usedAt = now;
  return token;
}

export class InMemoryEmailVerificationTokenRepository extends EmailVerificationTokenRepository {
  constructor(private readonly store: InMemoryIdentityStore) {
    super();
  }

  async replaceToken(input: NewOneTimeToken): Promise<void> {
    replaceToken(this.store.verificationTokens, input);
  }

  async findByHash(tokenHash: string): Promise<OneTimeTokenRecord | null> {
    return findByHash(this.store.verificationTokens, tokenHash);
  }

  async consumeAndVerifyUser(tokenId: string, now: Date): Promise<boolean> {
    const token = consume(this.store.verificationTokens, tokenId, now);
    if (!token) return false;
    const user = this.store.users.get(token.userId);
    if (user && user.status === 'PENDING_VERIFICATION') {
      user.status = 'ACTIVE';
      user.emailVerifiedAt = now;
    }
    return true;
  }
}

export class InMemoryPasswordResetTokenRepository extends PasswordResetTokenRepository {
  constructor(private readonly store: InMemoryIdentityStore) {
    super();
  }

  async replaceToken(input: NewOneTimeToken): Promise<void> {
    replaceToken(this.store.resetTokens, input);
  }

  async findByHash(tokenHash: string): Promise<OneTimeTokenRecord | null> {
    return findByHash(this.store.resetTokens, tokenHash);
  }

  async consumeAndResetPassword(tokenId: string, passwordHash: string, now: Date): Promise<boolean> {
    const token = consume(this.store.resetTokens, tokenId, now);
    if (!token) return false;
    const user = this.store.users.get(token.userId);
    if (user) user.passwordHash = passwordHash;
    for (const other of this.store.resetTokens.values()) {
      if (other.userId === token.userId && !other.usedAt && !other.revokedAt) other.revokedAt = now;
    }
    for (const session of this.store.sessions.values()) {
      if (session.userId === token.userId && !session.revokedAt) {
        session.revokedAt = now;
        session.revokedReason = 'PASSWORD_RESET';
      }
    }
    return true;
  }
}

export class InMemoryRolesRepository extends RolesRepository {
  async listWithPermissions(): Promise<RoleWithPermissions[]> {
    return [
      { code: 'MEMBER', name: 'Thành viên', description: null, isSystem: true, permissions: [] },
      { code: 'ADMIN', name: 'Quản trị viên', description: null, isSystem: true, permissions: ['identity.roles.read'] },
    ];
  }
}

/** Ghi lại email thay vì gửi; test lấy token rõ từ đây. */
export class FakeEmailSender extends EmailSender {
  readonly sent: AuthEmail[] = [];

  async send(email: AuthEmail): Promise<void> {
    this.sent.push(email);
  }

  lastTokenFor(type: 'EMAIL_VERIFICATION' | 'PASSWORD_RESET', to: string): string {
    const email = [...this.sent].reverse().find((candidate) => candidate.type === type && candidate.to === to);
    if (!email || !('token' in email)) throw new Error(`No ${type} email sent`);
    return email.token;
  }
}

export class RecordingAuditLog extends SecurityAuditLog {
  readonly events: SecurityEvent[] = [];

  async record(event: SecurityEvent): Promise<void> {
    this.events.push(event);
  }

  types(): string[] {
    return this.events.map((event) => event.type);
  }
}

/** Bộ fake đầy đủ cho một test. */
export function createIdentityFakes() {
  const store = new InMemoryIdentityStore();
  return {
    store,
    clock: new FakeClock(),
    users: new InMemoryUsersRepository(store),
    sessions: new InMemorySessionsRepository(store),
    verificationTokens: new InMemoryEmailVerificationTokenRepository(store),
    resetTokens: new InMemoryPasswordResetTokenRepository(store),
    roles: new InMemoryRolesRepository(),
    email: new FakeEmailSender(),
    audit: new RecordingAuditLog(),
  };
}

export type IdentityFakes = ReturnType<typeof createIdentityFakes>;
