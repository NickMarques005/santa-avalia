import { WithAudit } from "../../../shared/types/audit/audit.types";
import { WithLifecycle } from "../../../shared/types/lifecycle/lifecycle.types";
import { AppUser } from "../../user/types/user.types";
import { EventPeriod } from "../../../shared/types/features/period/period.types";
import { EventSettings } from "./event.settings.types";
import {
  EventImage,
  EventLocation,
  EventSetup,
  EventStatus,
} from "./event.structure.types";

export interface AcademicEventBase {
  id: string;
  name: string;
  slug?: string;
  shortDescription?: string;
  description?: string;
  period?: EventPeriod;
  location?: EventLocation | null;
  image?: EventImage | null;
  organizerIds?: string[];
  memberIds: string[];
  disciplineIds?: string[];
  projectIds?: string[];
  settings?: EventSettings;
  isPublished: boolean;
  publishedAt?: string;
  status?: EventStatus;
  effectiveStartAt?: string;
  effectiveEndAt?: string;
  // Ciclo de vida agendado (Fase 2): fim prorrogado (vale quando posterior a effectiveEndAt — ver
  // getScheduledEndAt) e início/fim REAIS, nulos enquanto a transição não aconteceu.
  extendedEndAt?: string | null;
  actualStartAt?: string | null;
  actualEndAt?: string | null;
  lifecycle?: {
    jobsSyncedAt?: string | null;
    lastTransitionError?: {
      kind: "start" | "complete";
      message: string;
      at: string;
      attempts: number;
    } | null;
    cancelledAt?: string | null;
    cancelReason?: string | null;
    rankFrozenAt?: string | null;
    // Resultados liberados ao público/participantes (Fase 6); ausente/`null` = não publicados.
    resultsPublishedAt?: string | null;
    lastExtension?: {
      previousEndAt: string;
      newEndAt: string;
      reason: string;
      at: string;
    } | null;
  };
  // campos computados pelo backend (não são colunas do banco de dados)
  members?: EventMember[];
  organizers?: EventMember[];
  setup?: EventSetup;
}

export type AcademicEvent = WithAudit<WithLifecycle<AcademicEventBase>>; // auditoria (createdAt, updatedAt) e lifecycle (delete/archive)

export type EventMemberJoinMethod = "entry_request" | "entry_invite" | "direct_add";

// AppUser + isOrganizer (compatibilidade com o uso já espalhado pelo app —
// criação de evento, view pública, etc., todos tratando EventMember como um
// AppUser "marcado"). uid/username/joinedAt/joinMethod são os campos que GET
// events/:id/members de fato adiciona; email não vem desse endpoint apesar de
// o tipo permitir (AppUser já o declara) — fica undefined em dados reais,
// presente em mocks legados.
export type EventMember = AppUser & {
  uid?: string;
  isOrganizer?: boolean;
  joinedAt?: string | null;
  joinMethod?: EventMemberJoinMethod | null;
};

// GET events/:id/members/engagement — métricas cruas da semana; a
// interpretação em tier/mensagem (ex.: "Ótimo engajamento!") é 100% frontend
// (ver resolveEngagementMessage), pensada pra não soar sem sentido em times
// muito pequenos (1 membro ativo == 100%, mas isso não diz muito).
export interface MemberEngagementSummary {
  totalMembers: number;
  activeMembers: number;
  activePercentage: number;
  periodDays: number;
}