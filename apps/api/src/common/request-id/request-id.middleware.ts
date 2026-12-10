import { randomUUID } from 'node:crypto';
import type { NextFunction, Request, Response } from 'express';

export const REQUEST_ID_HEADER = 'x-request-id';

/** Chỉ nhận request ID từ client nếu đúng định dạng an toàn, tránh chèn ký tự lạ vào log/header. */
const SAFE_REQUEST_ID = /^[A-Za-z0-9._-]{8,128}$/;

export function resolveRequestId(incoming: string | string[] | undefined): string {
  const candidate = Array.isArray(incoming) ? incoming[0] : incoming;
  return candidate && SAFE_REQUEST_ID.test(candidate) ? candidate : randomUUID();
}

/** Gắn request ID vào `res.locals` và header phản hồi để đối chiếu log giữa client và server. */
export function requestIdMiddleware(request: Request, response: Response, next: NextFunction): void {
  const requestId = resolveRequestId(request.headers[REQUEST_ID_HEADER]);
  response.locals.requestId = requestId;
  response.setHeader(REQUEST_ID_HEADER, requestId);
  next();
}

export function getRequestId(response: Response): string | undefined {
  const value: unknown = response.locals.requestId;
  return typeof value === 'string' ? value : undefined;
}
