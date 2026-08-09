// ---------------------------------------------------------------------
// Forms — item usado na gestão (Visão Geral / lista de forms)

import { FormattedEvaluation } from "@/features/evaluations/types/evaluation.types";
import { EventFormItemData } from "@/features/form/types/form.item.types";
import { FormUser } from "@/features/form/types/form.types";
import { ReportItem } from "@/features/reports/types/report.types";

// ---------------------------------------------------------------------
export type EditFormItem = Omit<
  EventFormItemData,
  "projectId" | "projectName"
> & {
  projectId?: string;
  projectName?: string;
  responsesCount?: number; // calculado no backend
  sectionsCount: number;
  fieldCount: number;
  activeUsers: FormUser[];
};

// ---------------------------------------------------------------------
// Avaliações — item usado na gestão (Visão Geral / lista de avaliações)
// ---------------------------------------------------------------------
export type EditEvaluationItem = FormattedEvaluation & {
  evaluatorName: string;
  evaluatorAvatarUrl?: string;
};

// ---------------------------------------------------------------------
// Relatório já é praticamente "edit-ready"; só adicionamos um label de origem
// ---------------------------------------------------------------------
export type EditReportItem = ReportItem & {
  generatedByLabel?: string; // ex: "Gerado por sistema", "Carlos Mendes"
};

// ---------------------------------------------------------------------
// Unificação para a tabela da Visão Geral (todos os tipos de recurso juntos)
// ---------------------------------------------------------------------
export type ResourceKind =
  | "project"
  | "discipline"
  | "form"
  | "evaluation"
  | "report";

// Só 4 variantes — são as únicas que algum mapper de fato atribui
// (project/form/evaluation). "info"/"purple" nunca foram usados, tirados
// daqui de propósito: classe/variante sem consumidor real é dívida, não
// flexibilidade.
export type ResourceBadgeVariant = "success" | "warning" | "danger" | "neutral";

export interface ResourceOverviewItem {
  id: string;
  kind: ResourceKind;
  name: string;
  description?: string;
  avatarUrl?: string;
  typeLabel: string; // "Projeto" | "Disciplina" | "Form" | "Avaliação" | "Relatório"
  statusLabel?: string; // vazio para disciplinas (sem badge de status no design)
  statusVariant?: ResourceBadgeVariant;
  infoText: string; // ex: "Equipe Alpha • 2 disciplinas"
  // OBRIGATÓRIO — cada mapper (projectToOverviewItem, formToOverviewItem etc.)
  // é responsável por garantir um fallback (?? createdAt / new Date().toISOString())
  // antes de montar o item. Deixar opcional aqui só empurrava o problema pra
  // quem consome (new Date(undefined), .sort(), formatRelativeTimeFromNow).
  updatedAt: string;
  primaryActionLabel: string; // "Abrir" | "Ver projetos" | "Editar" | "Visualizar"
  secondaryActionLabel?: string; // "Baixar", quando aplicável
}

export interface ResourceOverviewStats {
  totalResources: number;
  pendingReview: number;
  updatedThisWeek: number;
  resourceTypesCount: number;
}

// ---------------------------------------------------------------------
// Prontidão dos recursos
// ---------------------------------------------------------------------
export interface ResourceReadinessEntry {
  kind: ResourceKind;
  ready: number;
  pending: number;
}

// ---------------------------------------------------------------------
// Cobertura de avaliação — projetos publicados que não têm formulário
// vinculado (formIds vazio). MANTIDO NO TIPO, mas não é mais consumido na
// Visão Geral: é uma lente específica de um único recurso (projeto x
// avaliação), não de gerenciamento geral — pertence à página de
// Avaliações quando ela existir. O tipo fica pronto pra reaproveitar lá.
// ---------------------------------------------------------------------
export interface EvaluationCoverageGapItem {
  id: string;
  name: string;
  reason: string; // "Sem formulário anexado"
}

export interface EvaluationCoverageSummary {
  coveredCount: number;
  totalPublished: number;
  gaps: EvaluationCoverageGapItem[];
}

// ---------------------------------------------------------------------
// Vínculos incompletos — relação entre recursos, não status individual
// (disciplina sem projeto, projeto sem disciplina, form nunca anexado).
// ---------------------------------------------------------------------
export interface LinkageGapItem {
  id: string;
  kind: "discipline" | "project" | "form";
  name: string;
  reason: string;
}

// ---------------------------------------------------------------------
// Carga de trabalho da equipe — quantos recursos cada pessoa da equipe
// (não os alunos dos grupos de projeto) está segurando, cruzando os 3
// tipos onde já existe uma pessoa staff associada: disciplina
// (responsável), form (criador), avaliação (avaliador). Ajuda a enxergar
// se a configuração do evento está concentrada em poucas pessoas.
// ---------------------------------------------------------------------
export interface TeamWorkloadEntry {
  name: string;
  avatarUrl?: string;
  resourceCount: number;
}

// ---------------------------------------------------------------------
// Composição dos recursos por tipo — decompõe visualmente o "N recursos
// no total" do stat card. Diferente de Prontidão (que mede pronto vs
// pendente): aqui é só "existe, quanto" — útil em qualquer momento do
// ciclo de vida do evento (cedo mostra o esqueleto sendo montado, tarde
// mostra a forma final do inventário).
// ---------------------------------------------------------------------
export interface ResourceCompositionEntry {
  kind: ResourceKind;
  count: number;
}

export interface ResourceIssueItem {
  id: string;
  kind: ResourceKind;
  title: string;
  issueLabel: string;
  avatarUrl?: string;
  // Só relevante quando o card é renderizado com isAttention — controla a
  // cor do badge circular sobreposto na imagem/fallback.
  severity?: "danger" | "warning";
}
