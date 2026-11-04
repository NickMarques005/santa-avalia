import type { UserRole } from "@/shared/types/auth/userRole.types";
import type { PublicEventStatus } from "@/features/events/types/event.item.types";

// Contrato da API de perfil (`GET /api/user/profile/:username[/stats|/events|/disciplines|/milestones]`, backend `domains/users`).

/** "Sobre" do perfil — campo não preenchido vem como string vazia. */
export interface ProfileAbout {
  bio: string;
  institution: string;
  position: string;
  lattesUrl: string;
  linkedinUrl: string;
  websiteUrl: string;
}

export const EMPTY_PROFILE_ABOUT: ProfileAbout = {
  bio: "",
  institution: "",
  position: "",
  lattesUrl: "",
  linkedinUrl: "",
  websiteUrl: "",
};

/** Limites do "Sobre" — espelham o UpdateProfileSchema do backend. */
export const PROFILE_ABOUT_LIMITS = { bio: 500, institution: 120, position: 120, link: 200 } as const;

/**
 * Perfil público. Para perfil privado visto por terceiros, `role`/`createdAt`/`id` vêm ausentes
 * (só nome, @username e foto); o servidor é quem decide — o front só reflete.
 */
export interface PublicProfile {
  /** Só para logado e perfil completo. */
  id?: string;
  name: string;
  username: string;
  avatar: string | null;
  isPrivate: boolean;
  isOwner: boolean;
  role?: UserRole;
  createdAt?: string;
  /** Só no perfil completo. */
  about?: ProfileAbout;
}

/** O servidor devolveu só o resumo (perfil privado de outra pessoa). */
export const isRestrictedProfile = (profile: PublicProfile): boolean =>
  profile.isPrivate && !profile.isOwner && profile.role === undefined;

export interface ProfileStats {
  events: {
    /** Mesma regra da lista "Eventos que participei" (organizador ou membro; sem rascunho/arquivado/excluído). */
    total: number;
    /** Só os em andamento. */
    ongoing: number;
    finished: number;
    organized: number;
  };
  evaluations: {
    /** Designadas (não descartadas, de qualquer status; eventos cancelados ficam de fora). */
    assigned: number;
    completed: number;
    /** Projetos distintos avaliados. */
    projects: number;
    /** Eventos distintos com avaliação concluída. */
    events: number;
    /** Média das notas atribuídas (0–10). Só o dono recebe. */
    averageScore: number | null;
  };
  /** Só o dono recebe. */
  reports: { saved: number } | null;
  isOwner: boolean;
}

/** `cancelled` só chega para o dono (eventos cancelados não são públicos). */
export type ProfileEventStatus = PublicEventStatus | "cancelled";

/** Progresso da PESSOA no evento (avaliações); a média só chega para o dono. */
export interface ProfileEventEvaluation {
  assigned: number;
  completed: number;
  averageScore: number | null;
}

export interface ProfileEventItem {
  id: string;
  slug: string;
  name: string;
  imageUrl: string | null;
  status: ProfileEventStatus;
  startDate: string | null;
  endDate: string | null;
  locationName: string | null;
  memberCount: number;
  projectCount: number;
  roleInEvent: "organizer" | "member";
  joinedAt: string | null;
  /** `null` = a pessoa não tem avaliações neste evento. */
  evaluation: ProfileEventEvaluation | null;
  /** Só o dono recebe (marca eventos privados/internos). */
  visibility?: string | null;
}

/** Disciplina em que a pessoa é responsável acadêmica (agrupada por nome). */
export interface ProfileDisciplineItem {
  name: string;
  eventCount: number;
}

/** Marco da participação: entrou num evento (`role` = papel atual) ou concluiu `count` avaliações. */
export interface ProfileMilestoneItem {
  id: string;
  type: "joined" | "evaluated";
  at: string;
  event: { id: string; slug: string; name: string };
  role?: "organizer" | "member";
  count?: number;
}
