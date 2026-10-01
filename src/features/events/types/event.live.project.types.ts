import type { DisciplineItem } from "@/features/disciplines/types/discipline.types";
import type { ProjectGroupMember } from "@/features/projects/types/project.types";
import type { LiveSessionProjectState } from "./event.live.overview.types";

// Tipos da aba "Projetos" do evento em andamento. O projeto aqui é uma
// projeção de leitura pensada pro card/filtros do live: junta o Project com
// o agregado das Evaluations dele (progresso) e a designação do usuário logado
// — nada disso vive em `Project` (cujo `status` ainda é stub, ver
// project.types.ts), então o backend deve devolver essa forma já resolvida.

// "mine" = projetos em que o usuário logado é avaliador de ao menos 1 vínculo.
export type LiveProjectScope = "mine" | "all";

// Mesma semântica de LiveSessionProjectState, só que agregando TODAS as
// avaliações do projeto no evento (não só as de uma sessão).
export type LiveProjectEvaluationState = LiveSessionProjectState;

export type LiveProjectStateFilter = "all" | LiveProjectEvaluationState;

export type LiveProjectSortType =
  | "nameAsc"
  | "nameDesc"
  | "progressDesc" // mais avaliados primeiro
  | "progressAsc"; // menos avaliados primeiro

export interface LiveEventProjectItem {
  id: string;
  name: string;
  description?: string | null;
  avatarUrl?: string;
  groupMembers: ProjectGroupMember[];
  disciplines: DisciplineItem[];
  // sessões (Occurrence) em que o projeto tem ao menos 1 vínculo designado
  sessionIds: string[];
  // cada avaliador de cada vínculo form×projeto conta como 1 avaliação
  totalEvaluations: number;
  completedEvaluations: number;
  evaluationState: LiveProjectEvaluationState;
  isAssignedToMe: boolean;
}

export interface LiveEventProjectSummary {
  total: number;
  completed: number;
  inProgress: number;
  pending: number;
  unassigned: number;
}

export interface LiveEventProjectSessionOption {
  id: string;
  title: string;
}

// Opções dos filtros de disciplina/sessão — o backend devolve junto da
// listagem pra não precisar de endpoints extras só pra popular dropdowns.
export interface LiveEventProjectFacets {
  disciplines: DisciplineItem[];
  sessions: LiveEventProjectSessionOption[];
}

// Params prontos pra query de listagem (ver useLiveEventProjectControls).
export interface LiveEventProjectsQuery {
  scope: LiveProjectScope;
  sort: LiveProjectSortType;
  search?: string;
  disciplineId?: string;
  sessionId?: string;
  state?: LiveProjectEvaluationState;
}

export interface LiveEventProjectsPage {
  items: LiveEventProjectItem[];
  total: number;
  // false = o usuário não gerencia o evento e só enxerga os projetos que avalia (o backend trata "all" como
  // "mine") — a tela esconde o seletor Meus/Todos.
  canViewAll: boolean;
  // summary/facets descrevem o escopo (Meus/Todos), não os filtros
  // refinados — assim o resumo não "encolhe" enquanto o usuário filtra.
  summary: LiveEventProjectSummary;
  facets: LiveEventProjectFacets;
}
