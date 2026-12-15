import type { PublicDisciplineItem } from "@/features/events/types/event.public.types";
import type { AwardIcon } from "@/features/awards/types/award.types";

// Contrato da API pública de projetos (`GET /api/public/projects/**` e `.../events/:slug/projects`).
// Fonte única dos tipos públicos de projeto (os tipos de mock antigos foram removidos).

export interface PublicProjectItem {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  avatarUrl: string | null;
  eventSlug: string;
  eventName: string;
  /** ISO-8601 UTC — base da ordenação "mais recente". */
  createdAt: string;
  /** Média final na escala `maxScore`; `null` até o organizador publicar os resultados (ou projeto sem nota). */
  avgGrade: number | null;
  /** `null` até o organizador publicar os resultados. */
  evaluationsCount: number | null;
  /** Escala do `avgGrade` (ex.: 10); `null` até o organizador publicar os resultados. */
  maxScore: number | null;
}

/** Integrante do grupo — sem RA e sem e-mail (dado pessoal). */
export interface PublicGroupMember {
  id: string;
  name: string;
  avatarUrl: string | null;
  isLeader: boolean;
}

export interface PublicProjectEventRef {
  slug: string;
  name: string;
  avatarUrl: string | null;
}

/**
 * Avaliação ENVIADA exibível (não-enviadas/não-compareceu nunca vêm). Nome/avatar `null` quando o evento é anônimo
 * (exceto para a gestão). `finalGrade` está na mesma escala do `maxScore` do projeto.
 */
export interface PublicProjectEvaluation {
  id: string;
  evaluatorName: string | null;
  evaluatorAvatarUrl: string | null;
  finalGrade: number | null;
  generalFeedback: string | null;
  /** Só `true` para a gestão: o comentário está escondido do público. */
  feedbackHidden: boolean;
  submittedAt: string | null;
}

/** `manager` = organizador, quem gerencia avaliações do evento ou admin. */
export type PublicEvaluationsAudience = "public" | "author" | "manager";

/** Por que a lista está como está (dirige o estado vazio). */
export type PublicEvaluationsAccessState =
  | "visible"
  | "no_evaluations"
  | "event_not_finished"
  | "results_unpublished"
  | "authors_only";

export interface PublicEvaluationsAccess {
  state: PublicEvaluationsAccessState;
  audience: PublicEvaluationsAudience;
  /** Gestão vendo antes de publicar: o público ainda não vê nota nem avaliações. */
  preview: boolean;
  /** "Avaliações públicas" ligado no evento. */
  feedbackPublic: boolean;
  evaluatorsAnonymous: boolean;
  /** Id do evento para tornar as avaliações públicas daqui; `null` sem `canManageSettings` (ou já públicas/arquivado). */
  settingsEventId: string | null;
  /** Id do evento para publicar os resultados (pós-evento); só na prévia e com `canPublish`. */
  publishEventId: string | null;
}

export interface PublicProjectDetails extends PublicProjectItem {
  /** Slug vigente. Diferente do da URL ⇒ `navigate(replace)`. */
  canonicalSlug: string;
  event: PublicProjectEventRef;
  /** `[]` quando o evento escondeu as disciplinas. */
  disciplines: PublicDisciplineItem[];
  groupMembers: PublicGroupMember[];
  /** `[]` quando não há o que o visitante possa ver — o motivo vem em `evaluationsAccess.state`. */
  evaluations: PublicProjectEvaluation[];
  evaluationsAccess: PublicEvaluationsAccess;
  /** Premiações do projeto no evento (resultados publicados); vazio sem nenhuma. */
  awards: { id: string; name: string; icon: AwardIcon }[];
}

/** Projeto premiado como o público vê (sem nota). */
export interface PublicAwardProject {
  id: string;
  slug: string;
  name: string;
  avatarUrl: string | null;
  /** Disciplinas do projeto; vazio com disciplinas ocultas no evento. */
  disciplines: { id: string; name: string }[];
}

export interface PublicAward {
  id: string;
  name: string;
  description: string | null;
  icon: AwardIcon;
  projects: PublicAwardProject[];
}

export interface PublicAwardsEvent {
  slug: string;
  name: string;
  avatarUrl: string | null;
  /** Projetos públicos premiados (distintos). */
  awardedCount: number;
  /** ISO — o evento sai da vitrine de premiados três meses depois desta data. */
  publishedAt: string;
}

/** Um item de `data` em `GET /public/projects/awards`: os premiados de um evento. */
export interface PublicEventAwards {
  event: PublicAwardsEvent;
  awards: PublicAward[];
}

/** Extras do `meta` das listas de projeto: a ordenação realmente aplicada (ordenação desconhecida cai em `dateDesc`). */
export interface PublicProjectListMeta {
  sort: string;
  /** Disciplina do filtro `discipline`; `null` se o id não existir, ausente sem filtro. */
  discipline?: { id: string; name: string } | null;
}
