import { ProviderType } from "../auth/authProvider.types";
import { UserRole } from "../auth/userRole.types";
import { CompactRecentEventItem } from "../features/event/event.item.types";

export type AppUserStatus =
  | "awaiting_approval"
  | "active"
  | "inactive";

export interface UserData {
  id: string;
  uid: string;
  name: string;
  username: string;
  email: string;
  role: UserRole;
  isEmailVerified?: boolean;
  status: AppUserStatus;
  provider?: ProviderType;
  avatar?: string;
  avatarId?: string | null;
  createdAt?: string;
  updatedAt?: string;
  deletedAt?: string;
}

export interface AppUser {
  id: string;
  username?: string;
  email: string;
  name: string;
  avatar?: string;
  role: UserRole;
  recentEvents?: CompactRecentEventItem[];
  status: AppUserStatus;
  providers?: ProviderType[];
  createdAt?: string;
  updatedAt?: string;
  deletedAt?: string;
}

export interface CompactAppUser {
  id: string;
  username?: string;
  name: string;
  avatar?: string;
  role: UserRole;
}

export type CompactCollaborator = CompactAppUser;

// Snapshot do usuário para salvamento
export interface UserSnapshot {
  id: string;
  username?: string;
  name: string;
  avatar?: string;
  role: UserRole;
  snapshotAt: string;      // quando esse snapshot foi tirado
  isAnonymized?: boolean;  // se o usuário foi deletado permanentemente
}
