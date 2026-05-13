import { EventStatus } from "./event.structure.types";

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
   * - no_form: evento upcoming/in_progress sem formulário criado
   * - low_progress: in_progress com menos de 30% de avaliações concluídas
   * - stale_draft: draft sem edição há mais de 7 dias
   * - null: nenhum problema detectado
   */
  alertType?: "ending_soon" | "low_progress" | "stale_draft" | null;
}

export interface RecentlyEditedEventItem {
  eventId: string;
  eventName: string;
  status: EventStatus;
  lastEditedAt: string; // ISO 8601
  projectCount: number;
  imageUrl?: string | null;
}

/**
 * Dado bruto de evento em andamento retornado pelo backend.
 * Usado no hero slider da landing de eventos.
 */
export interface InProgressPublicEventItem {
  id: string;
  name: string;
  shortDescription?: string | null;
  /** URL da imagem de capa do evento */
  imageUrl?: string | null;
  status: Extract<EventStatus, "in_progress">;
  /** Data de início ISO 8601 */
  startDate?: string | null;
  /** Data de fim ISO 8601 */
  endDate?: string | null;
  locationName?: string | null;
  memberCount?: number;
}

/**
 * Dado bruto de próximo evento retornado pelo backend.
 * Usado no carrossel de próximos eventos da landing.
 */
export interface UpcomingPublicEventItem {
  id: string;
  name: string;
  shortDescription?: string | null;
  imageUrl?: string | null;
  status: Extract<EventStatus, "upcoming">;
  /** Data de início ISO 8601 */
  startDate?: string | null;
  /** Data de fim ISO 8601 */
  endDate?: string | null;
  locationName?: string | null;
  memberCount?: number;
}

/**
 * Dado bruto de evento concluído retornado pelo backend.
 * Usado no grid de eventos recentes da landing e na página de concluídos.
 */
export interface CompletedPublicEventItem {
  id: string;
  name: string;
  shortDescription?: string | null;
  imageUrl?: string | null;
  status: Extract<EventStatus, "completed">;
  /** Data de início ISO 8601 */
  startDate?: string | null;
  /** Data de fim ISO 8601 */
  endDate?: string | null;
  locationName?: string | null;
  memberCount?: number;
  projectCount?: number;
}

/** Status visíveis publicamente — draft e cancelled não aparecem para o usuário */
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
