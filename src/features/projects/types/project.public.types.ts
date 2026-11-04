import type { PublicDisciplineItem } from "@/features/events/types/event.public.types";

// Contrato da API pública de projetos (`GET /api/public/projects/**` e `.../events/:slug/projects`).
// Fonte única dos tipos públicos de projeto (os tipos de mock antigos foram removidos).
// Não existe `status` do projeto no contrato público (o status do backend ainda é um stub).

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
 * Avaliação exibível (Fase 6). A lista só vem preenchida com os resultados publicados E (o evento ligou o feedback
 * público OU o visitante logado é autor do projeto). Nome/avatar `null` quando o evento é anônimo. `finalGrade` está
 * na mesma escala do `maxScore` do projeto.
 */
export interface PublicProjectEvaluation {
  id: string;
  evaluatorName: string | null;
  evaluatorAvatarUrl: string | null;
  status: "completed" | "not_evaluated" | "no_show";
  finalGrade: number | null;
  generalFeedback: string | null;
  submittedAt: string | null;
}

export interface PublicProjectDetails extends PublicProjectItem {
  /** Slug vigente. Diferente do da URL ⇒ `navigate(replace)`. */
  canonicalSlug: string;
  event: PublicProjectEventRef;
  /** `[]` quando o evento escondeu as disciplinas. */
  disciplines: PublicDisciplineItem[];
  groupMembers: PublicGroupMember[];
  /** `[]` quando não há o que o visitante possa ver (resultados fechados ou feedback não público). */
  evaluations: PublicProjectEvaluation[];
}

/** Posição do ranking (empate divide a posição: 1, 1, 3) — a lista vem `[]` até algum evento publicar os resultados. */
export interface PublicProjectRankingItem {
  rank: number;
  id: string;
  slug: string;
  name: string;
  avatarUrl: string | null;
  avgGrade: number | null;
  evaluationsCount: number | null;
  /** Escala do `avgGrade`. */
  maxScore: number | null;
}

/** `meta` de `GET /public/projects/ranking` (`data` é `PublicProjectRankingItem[]`). */
export interface PublicProjectRankingMeta {
  /** Evento a que o ranking se refere; `null` enquanto não houver resultados liberados. */
  event: { slug: string; name: string } | null;
  limit: number;
}

/** Extras do `meta` das listas de projeto: a ordenação realmente aplicada (`gradeDesc/gradeAsc` hoje caem em `dateDesc`). */
export interface PublicProjectListMeta {
  sort: string;
  /** Disciplina do filtro `discipline`; `null` se o id não existir, ausente sem filtro. */
  discipline?: { id: string; name: string } | null;
}
