import { UserRole } from '../enums';

export interface LoginDto {
  phoneOrEmail: string;
  password: string;
}

export interface RegisterDto {
  phone: string;
  fullName: string;
  password: string;
  email?: string;
  consent: boolean;
}

export interface UserSummaryDto {
  id: string;
  phone: string;
  fullName: string;
  email?: string;
  role: UserRole;
  isVerified: boolean;
}

export interface AuthResponseDto {
  accessToken: string;
  refreshToken: string;
  user: UserSummaryDto;
}
