import type {
  AppUser,
  FilterAppUserStatus,
} from "@/features/user/types/user.types";
import type { UserRole } from "@/shared/types/auth/userRole.types";

// Status

export type AdminUserStatus = FilterAppUserStatus;

// Entidades

/**
 * Usuário retornado pelas rotas de admin (inclui uid e isEmailVerified).
 */
export interface AdminUser extends AppUser {
  uid?: string;
  isEmailVerified?: boolean;
}

/**
 * Usuário na lixeira — deletedAt sempre presente.
 */
export interface BinUser extends AdminUser {
  deletedAt: string;
}

// Payloads de mutação

export interface CreateAdminUserPayload {
  name: string;
  email: string;
  role: UserRole;
  username?: string;
}

export interface UpdateAdminUserPayload {
  name?: string;
  role?: UserRole;
  status?: AdminUserStatus;
}

// Query params

export interface ListAdminUsersQuery {
  search?: string;
  status?: AdminUserStatus;
  isEmailVerified?: boolean;
  page?: number;
  limit?: number;
}

export interface ListBinUsersQuery {
  search?: string;
  page?: number;
  limit?: number;
}

// Resultado de operações em lote

export interface RestoreAllResult {
  restoredCount: number;
}

export interface EmptyBinResult {
  deletedCount: number;
}
