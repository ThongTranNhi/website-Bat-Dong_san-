import type { Request } from 'express';
import type { ClientContext } from '../sessions/session.types.js';

const MAX_USER_AGENT_LENGTH = 512;
const MAX_IP_LENGTH = 45;

/** IP và user agent của request, cắt theo độ dài cột trong database. IP đúng khi bật TRUST_PROXY sau Nginx. */
export function clientContextFrom(request: Request): ClientContext {
  const userAgent = request.headers['user-agent'];
  return {
    userAgent: userAgent ? userAgent.slice(0, MAX_USER_AGENT_LENGTH) : null,
    ipAddress: request.ip ? request.ip.slice(0, MAX_IP_LENGTH) : null,
  };
}
