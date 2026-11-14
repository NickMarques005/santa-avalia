import { EventPeriod } from "../../../shared/types/features/period/period.types";
import { EventRole, EventStatus } from "./event.structure.types";
import { EventCompactMember } from "./event.view.types";

// Representação de um evento (pasta)
export interface EventFolderItem {
  eventId: string;
  eventName: string;
  eventImage?: string;
  formsCount: number;
}

export interface CurrentEventItem {
  id: string;
  name: string;
  status: EventStatus;
  /** Período formatado como string legível (ex: "22 Mai – 26 Mai") */
  periodLabel: string;
  /** Local do evento — derivado de EventLocation.name + address */
  locationLabel?: string;
  /** Imagem de capa do evento */
  imageUrl?: string | null;
  /** Quantidade de avaliações pendentes do usuário neste evento */
  pendingEvaluations?: number;
}

/**
 * Visão administrativa de um evento.
 */
export interface AdminEventItem {
  id: string;
  slug: string;
  name: string;
  status: EventStatus;
  /** Período formatado como string legível (ex: "22 Mai – 26 Mai") */
  periodLabel: string;
  /** Data de início (ISO yyyy-MM-dd) — usada no selo de data dos cards */
  startDate?: string | null;
  imageUrl?: string | null;
  /** Quantidade de projetos vinculados */
  projectCount?: number;
  /** Quantidade de membros/avaliadores */
  memberCount?: number;
  /** Progresso de avaliações: concluídas / total esperado */
  evaluationProgress?: {
    completed: number;
    total: number;
  };
  /**
   * Alerta calculado pelo backend com base no estado do evento.
   * - upcoming_soon: gestão de eventos — começa em até 7 dias
   * - demais: Painel do admin (eventos que precisam de atenção), em ordem de urgência
   * - null: nenhum problema detectado
   */
  alertType?:
    | "upcoming_soon"
    | "late_start"
    | "ending_soon"
    | "low_progress"
    | "overdue_evaluations"
    | "results_pending"
    | null;

  // Campos de gestão administrativa (ManageEventsPage) — ver RDN-admin-manage-events.
  // Opcionais aqui porque outros consumidores deste tipo (ex: widgets do
  // dashboard admin) não precisam preenchê-los; a página de gestão sempre
  // recebe esses campos populados pelo backend.
  isPublished?: boolean;
  isArchived?: boolean;
  archivedAt?: string | null;
  organizerName?: string;
  organizerEmail?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface RecentlyEditedEventItem {
  eventId: string;
  eventName: string;
  status: EventStatus;
  lastEditedAt: string; // ISO 8601
  projectCount: number;
  imageUrl?: string | null;
}

/** Status visíveis publicamente — draft e cancelled não aparecem para o usuário (encerrado/concluído = "completed") */
export type PublicEventStatus = Extract<
  EventStatus,
  "upcoming" | "in_progress" | "completed"
>;

/**
 * Tipo unificado para eventos públicos independente do status.
 */
export interface PublicEventItem {
  id: string;
  name: string;
  shortDescription?: string | null;
  imageUrl?: string | null;
  status: PublicEventStatus;
  /** Data de início ISO 8601 */
  startDate?: string | null;
  /** Data de fim ISO 8601 */
  endDate?: string | null;
  locationName?: string | null;
  memberCount?: number;
  /** Apenas para eventos concluídos */
  projectCount?: number;
}

/**
 * Informações resumidas de um evento para exibição
 */
export interface CompactRecentEventItem {
  id: string;
  name: string;
  slug?: string;
  avatar?: string;
}

export type AvailableEventStatus = Extract<
  EventStatus,
  "upcoming" | "in_progress" | "closed" | "completed"
>;

export type AvailableEventAlertType =
  | "needs_evaluators" // Precisa de avaliadores para preencher ainda os formulários dos projetos
  | "upcoming_soon" // Está chegando perto de começar (menos de uma semana)
  | "pending_projects" // projetos que precisam terminar de serem publicados (finalizar a criação e alocação de formulários para serem avaliados)
  | "low_progress"; // Pouco progresso por um longo periodo

// Simplified card item for the events grid
export interface AvailableEventCardItem {
  id: string;
  name: string;
  slug: string;
  status: AvailableEventStatus;
  imageUrl?: string | null;
  startDate?: string | null;
  endDate?: string | null;
  locationName?: string | null;
  projectCount?: number;
  memberCount?: number;
  isPublished: boolean;
  userRole?: EventRole | null;
  alertType?: AvailableEventAlertType | null;
  alertCount?: number;
}

export interface FeaturedEventItem {
  id: string;
  name: string;
  slug: string;
  status: AvailableEventStatus;
  imageUrl?: string | null;
  startDate?: string | null;
  endDate?: string | null;
  locationName?: string | null;
  projectCount?: number;
  memberCount?: number;
  shortDescription?: string | null;
  isOpenForRegistration?: boolean;
  isPublished?: boolean;
  availableVacancies?: number;
  allowsDirectJoin?: boolean;
  isUserMember?: boolean;
}

export interface AppEventItem {
  id: string;
  name: string;
  slug: string;
  status: EventStatus;
  isPublished: boolean;
  imageUrl?: string | null;
  startDate?: string | null;
  endDate?: string | null;
  locationName?: string | null;
  projectCount: number;
  memberCount: number;
  memberAvatars?: EventCompactMember[];
  updatedAt?: string;
  // Identidade do usuário em relação ao evento
  isUserOrganizer?: boolean;
  isEventMember?: boolean;

  // Permissões granulares
  canEditEvent?: boolean;
  canManageMembers?: boolean;
  canPublish?: boolean;
  canManageSettings?: boolean;
  canExportData?: boolean;

  // Inscrição
  allowsDirectJoin?: boolean;
  isOpenForRegistration?: boolean;

  // Arquivamento (aba "Arquivados" em Meus Eventos)
  isArchived?: boolean;
  archivedAt?: string | null;

  // Salvar evento
  isSaved?: boolean;
}

export interface CalendarEventItem {
  id: string;
  name: string;
  slug: string;
  status: EventStatus;
  isPublished: boolean;
  period: EventPeriod;
  imageUrl?: string | null;
  locationName?: string | null;
  isUserOrganizer?: boolean;
  updatedAt?: string;
}

export interface MyEventsAwaitingDateMeta {
  total: number;
  draftCount: number;
}

export interface MyEventItem extends AppEventItem {
  pendingEvaluations?: number;
  /** Avaliações do evento: concluídas / total (não descartadas). Ausente se o evento não tem avaliações. */
  evaluationProgress?: { completed: number; total: number };
  alertType?: AvailableEventAlertType | null;
  alertCount?: number;
}

export interface MyEventsCounts {
  all: number;
  in_progress: number;
  upcoming: number;
  closed: number;
  completed: number;
  cancelled: number;
  draft: number;
  archived: number;
}

export interface MyEventLifecycleCounts {
  all: number;
  published: number;
  draft: number;
}

export interface MyCalendarEventsMeta {
  counts?: MyEventLifecycleCounts;
}

export interface MyEventsMeta {
  counts?: MyEventsCounts;
}

export interface EventPillItem {
  id: string;
  name: string;
  date: string;
  isPublished: boolean;
  imageUrl?: string | null;
}