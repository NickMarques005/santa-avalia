import { ProviderId } from "@/shared/types/auth/authProvider.types";
import { UserRole } from "@/shared/types/auth/userRole.types";
import { CompactRecentEventItem } from "@/features/events/types/event.item.types";

export type AppUserStatus = "awaiting_approval" | "active" | "inactive";

export type FilterAppUserStatus = AppUserStatus | "all";

// Static Popups do usuário
export interface UserStaticPopups {
  // popup de boas-vindas, para apresentar a plataforma na primeira vez que o usuário loga
  welcome: {
    completedAt: string | null; // ISO string (serializado do Date no backend)
  };
}

export interface UserData {
  id: string;
  uid: string;
  name: string;
  username: string;
  email: string;
  role: UserRole;
  isEmailVerified?: boolean;
  status: AppUserStatus;
  provider?: ProviderId;
  avatar?: string;
  avatarId?: string | null;
  createdAt?: string;
  updatedAt?: string;
  deletedAt?: string;
  staticPopups?: UserStaticPopups;
}

export interface AppUser {
  id: string;
  username?: string;
  // Opcional de propósito — endpoints de busca de colaboradores (usados por
  // SearchMemberOptionCard e afins) não devolvem email por padrão, pra não
  // expor dado sensível de outros usuários numa lista de busca/seleção. Só
  // vem populado em contextos onde faz sentido (perfil próprio, admin).
  email?: string;
  name: string;
  avatar?: string;
  role: UserRole;
  recentEvents?: CompactRecentEventItem[];
  status?: AppUserStatus;
  providers?: ProviderId[];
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

export interface CompactDefaultUser {
  id: string; // referência real, usado pra navegação/agregação
  name: string; // snapshot de exibição no momento da criação
  username?: string;
  avatarUrl?: string;
}

export type CompactCollaborator = CompactAppUser;

// Snapshot do usuário para salvamento
export interface UserSnapshot {
  id: string;
  username?: string;
  name: string;
  avatar?: string;
  role: UserRole;
  snapshotAt: string; // quando esse snapshot foi tirado
  isAnonymized?: boolean; // se o usuário foi deletado permanentemente
}
