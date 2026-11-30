// ---------------------------------------------------------------------
// Forms — item usado na gestão (Visão Geral / lista de forms)

import { FormattedEvaluation } from "@/features/evaluations/types/evaluation.types";
import { FormOverviewItem } from "@/features/form/types/form.item.types";
import { FormUser } from "@/features/form/types/form.types";
import { FormQuestionType } from "@/features/form/types/form-question-config.types";
import { ReportItem } from "@/features/reports/types/report.types";
import { DisciplineProjectLink } from "@/features/events/types/edit/discipline/discipline.types";
import type { IconType } from "react-icons";

// ---------------------------------------------------------------------
export type EditFormItem = Omit<
  FormOverviewItem,
  "projectId" | "projectName"
> & {
  // Join em lote FormAssignment -> Project feito no backend (ver
  // enrichWithProjects em form.services.ts) — um form pode estar vinculado a
  // vários projetos ao mesmo tempo, por isso array em vez do antigo
  // projectId/projectName singular (que nunca era populado de verdade).
  projects?: { id: string; name: string; avatarUrl?: string; isPublished?: boolean }[];
  responsesCount?: number; // calculado no backend
  // Vem do backend (listagem do evento): por que o form está "Em atenção". Vazio = sem pendência.
  attentionReasons?: { code: "no-sections" | "no-project"; message: string }[];
  sectionsCount: number;
  fieldCount: number;
  activeUsers: FormUser[];
};

// ─────────────────────────────────────────────────────────────────────
// Tipo de detalhe — só carregado na página de visualização do formulário
// (GET /events/:eventId/forms/:formId), nunca numa listagem paginada.
// ─────────────────────────────────────────────────────────────────────

// Discriminante leve de conteúdo — mesmo tipo usado em FormContentType, mas
// aqui só carrega o suficiente pra escolher o ícone do campo (ver
// getFormFieldSummaryIcon.helper.ts), sem o QuestionStructure inteiro que
// FormContent/FormQuestion carregam no builder.
export interface FormFieldSummary {
  id: string;
  contentType: "question" | "title-description" | "image" | "video";
  questionType?: FormQuestionType;
  title: string;
  isRequired: boolean;
  hasScoring: boolean;
}

export interface FormSectionSummary {
  id: string;
  title: string;
  fieldCount: number;
  fields?: FormFieldSummary[];
}

// Join client-side de FormAssignment (peso/modo de acesso/avaliadores) com
// os campos de exibição do projeto (nome/avatar/status/membros) —
// FormAssignment só carrega projectId, não tem esses campos embutidos.
// Espelha ProjectFormAssignmentView (edit-project.types.ts), na direção
// inversa: lá é "quais forms este projeto usa", aqui é "quais projetos
// usam este form". Ver mapFormAssignmentsToFormProjectAssignmentView.helper.ts.
export interface FormProjectAssignmentView {
  assignmentId: string;
  projectId: string;
  projectName: string;
  projectAvatarUrl?: string;
  projectIsScheduled?: DisciplineProjectLink["isScheduled"];
  projectStatus?: DisciplineProjectLink["status"];
  isPublished: boolean;
  memberCount?: number;
  accessMode: "restricted" | "open";
  relativeWeight?: number | null;
  gradedEvaluatorsCount: number;
}

// Entrada do feed de "Atividade recente" do formulário — mesmo shape usado
// em ProjectActivityLogEntry/DisciplineActivityLogEntry.
export interface FormActivityLogEntry {
  id: string;
  message: string;
  actorName?: string;
  actorAvatarUrl?: string;
  createdAt: string;
}

// Estende o item de lista com descrição completa, resumo das seções do
// formulário e atividade recente — formSnapshotUrl já vem de BaseFormItem
// (via FormOverviewItem), usado como "quase avatar" no header da página.
// Não confiar num eventual `linkedProject(s)` vindo populado do GET de
// detalhe — não há confirmação de que o backend hidrata isso. Igual a
// EditProjectDetail.disciplines, EditFormDetailPage resolve por conta
// própria via useListFormProjectAssignments + useListEventProjects({ids}).
export type EditFormDetail = EditFormItem & {
  fullDescription?: string;
  sections?: FormSectionSummary[];
  recentActivity?: FormActivityLogEntry[];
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

// Só as variantes que algum mapper de fato atribui — variante sem consumidor
// real é dívida, não flexibilidade. "purple" é o roxo do "Encerrado" (evento e
// form), para manter a mesma cor nos dois. "info" (azul) voltou porque "Agendado" precisa de uma cor
// própria: verde já é "Publicado/Ativo" e cinza lia como "sem estado".
export type ResourceBadgeVariant =
  | "success"
  | "warning"
  | "danger"
  | "info"
  | "purple"
  | "archived"
  | "neutral";

export interface ResourceOverviewItem {
  id: string;
  kind: ResourceKind;
  name: string;
  description?: string;
  avatarUrl?: string;
  typeLabel: string; // "Projeto" | "Disciplina" | "Form" | "Avaliação" | "Relatório"
  statusLabel?: string; // projeto: fase de publicação; form: ciclo de vida; disciplina: com/sem vínculo
  statusVariant?: ResourceBadgeVariant;
  statusIcon?: IconType; // opcional — sem ele o badge usa o ícone padrão da variante
  infoText: string; // ex: "Equipe Alpha • 2 disciplinas"
  // OBRIGATÓRIO — cada mapper (projectToOverviewItem, formToOverviewItem etc.)
  // é responsável por garantir um fallback (?? createdAt / new Date().toISOString())
  // antes de montar o item. Deixar opcional aqui só empurrava o problema pra
  // quem consome (new Date(undefined), .sort(), formatRelativeTimeFromNow).
  updatedAt: string;
  primaryActionLabel: string; // "Abrir" | "Ver projetos" | "Editar" | "Visualizar"
  secondaryActionLabel?: string; // "Baixar", quando aplicável
  // Presente quando o recurso NÃO pode ser excluído (projeto publicado/com avaliação iniciada, formulário
  // ligado a projeto publicado) — "Excluir" fica desabilitado com este motivo. Ver resourceLockReasons.helper.ts.
  deleteBlockedReason?: string;
  // false = só leitura aqui (avaliação/relatório): editar/duplicar/excluir vivem na página do próprio recurso.
  manageable?: boolean;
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

// ---------------------------------------------------------------------
// Em atenção — cross-kind (project/form hoje; discipline não tem sinal
// próprio de atenção). Movido pra cá (antes só existia no mock) porque
// `ResourceAttentionSectionCard` (compartilhado) já consome dado real na
// página de Projetos — o mock nunca devia ser a fonte do tipo.
// ---------------------------------------------------------------------
export interface ResourceAttentionItem {
  id: string;
  kind: ResourceKind;
  title: string;
  description: string;
  severity: "danger" | "warning";
  avatarUrl?: string | null;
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
  // Rota do recurso específico — quando presente, o item vira um LinkCard
  // navegável em vez de só visualização (ResourceIssueListCard).
  to?: string;
}
