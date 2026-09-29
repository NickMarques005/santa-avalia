import { FormStatus, FormType, FormUser } from "./form.types";
import { FormSettings, FormVisibility } from "./form-settings.types";
import { FormThemeConfig } from "./form-theme.types";
import { AttentionMessage } from "@/shared/types/ui/attentionMessage.types";

// Campos comuns a qualquer item de formulário editável, independente do tipo
interface BaseFormItem {
  id: string;
  title: string;
  description?: string;
  status: FormStatus;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
  formSnapshotUrl?: string;

  // Denormalizado de FormSettings.visibility — precisa estar no item de
  // listagem (não só no settings completo) pra filtrar "Todos" e decidir
  // ações de não-dono sem buscar o form inteiro (RDN-3G)
  visibility: FormVisibility;

  // Derivado client-side (computeFormAttentionMessages.helper.ts) — sem
  // endpoint de "issue"/diagnóstico no backend ainda, ver
  // progress/RDN-3B-forms-backend-requests.md. Alimenta o
  // HoverManyInfoIconWrap na tabela/grid e o filtro "Em atenção".
  attentionMessages?: AttentionMessage[];

  createdBy: FormUser;
  publishedBy?: FormUser;
  // presença de quem está editando agora (real-time via Yjs, só relevante
  // pra forms type "event", mas mantido aqui pra não obrigar narrowing
  // só pra ler colaboradores ativos)
  activeUsers: FormUser[];

  // computed fields — vêm prontos do backend, nunca o array cru de sections
  sectionsCount: number;
  fieldCount: number;
  responsesCount?: number;

  // Tema e configurações básicas do form — o backend já persiste e devolve
  // esses campos (Form.theme/Form.settings), precisam estar aqui pra
  // pré-preencher o painel "Editar informações" (EditCurrentEventFormSidebarPanel/
  // EditMyFormSidebarPanel) com o valor real em vez de cair sempre no default.
  theme?: FormThemeConfig;
  settings?: FormSettings;
}

// Formulário individual — criado por um professor fora de um evento.
// Pode ser vinculado depois, mas enquanto não for, não carrega nada de
// evento/projeto.
export interface SingleFormItem extends BaseFormItem {
  type: Extract<FormType, "single">;
  eventId?: string;
  eventName?: string;
  projectId?: string;
  projectName?: string;
}

// Formulário de evento — sempre amarrado a um evento e a um projeto.
// Aqui os campos são obrigatórios de propósito: não existe form "event"
// sem projeto vinculado no fluxo do produto.
export interface ProjectFormItem extends BaseFormItem {
  type: Extract<FormType, "event">;
  eventId: string;
  eventName: string;
  projectId: string;
  projectName: string;
}

// Tipo unificado usado pela OverviewFormsPage — um card, um grid, uma
// lista, filtrando via `item.type` em vez de checar presença de campo.
export type FormOverviewItem = SingleFormItem | ProjectFormItem;

// Alias de compatibilidade, caso algo antigo ainda importe EditFormItem.
// Preferir FormOverviewItem em código novo.
export type EditFormItem = FormOverviewItem;

// Type guards — evitam `item.type === "event"` espalhado pelo código
export function isProjectFormItem(item: FormOverviewItem): item is ProjectFormItem {
  return item.type === "event";
}

export function isSingleFormItem(item: FormOverviewItem): item is SingleFormItem {
  return item.type === "single";
}

// Representação simplificada de um formulário disponível para importação
export interface ImportableFormItem {
  id: string;
  title: string;
  formSnapshotUrl?: string;
  type: FormType;
  createdAt: string;
  updatedAt: string;
  questionsCount: number;
  eventName?: string;
  eventId?: string;
  projectName?: string;
}

// DTO leve de formulário recente para o dashboard/slider.
// Retornado por GET /forms/recent — backend limita a N registros,
// ordenado por lastEditedAt. Filtro exato pedido em RDN-3O: editados há
// menos de 2 dias, excluindo excluído/arquivado/privado (form ou evento).
export interface RecentFormItemData {
  formId: string;
  title: string;
  type: FormType;
  status: FormStatus;
  eventId?: string;
  eventName?: string;
  fieldCount: number;
  lastEditedAt: string;
  formSnapshotUrl?: string;
  // Precisa vir no DTO pra decidir client-side se quem está vendo pode
  // navegar pro Form Builder (dono) ou só tem as ações de não-dono
  // (Compartilhar/Criar formulário.../Criar template..., RDN-3O) — mesmo
  // campo já usado em BaseFormItem, aqui só o suficiente pra comparar id.
  createdBy: FormUser;
}

// Stats do banner da FormsOverviewPage ("Meus Formulários") — escopadas ao
// usuário autenticado, cobrindo `single` (ownerId = ele) e `event` (dos
// eventos em que ele é membro), sem relação com a aba selecionada
// (Todos/Individuais/De Projeto). Retornado por GET /forms/stats.
// `archivedCount` substitui o antigo `projectFormsCount`: esse número já
// aparece no toggle de tipo da própria página (contagem "De Projeto").
export interface FormsStats {
  publishedCount: number;
  draftsCount: number;
  archivedCount: number;
  totalResponsesCount: number;
}

// Escopo de listagem de GET forms/me — mesmo papel de "scope":"my" em
// EVENT_ENDPOINTS.GET_MY_EVENTS, mas aqui os 3 valores viram abas na UI
// (Todos/Individuais/De Projeto) em vez de um único "my" fixo (RDN-3G)
export type MyFormScope = "all" | "individual" | "project";

export interface MyFormsCounts {
  all: number;
  individual: number;
  project: number;
}

export interface MyFormsMeta {
  counts?: MyFormsCounts;
}

export interface CompactFormView {
  id: string;
  title: string;
  description?: string;
  formSnapshotUrl?: string;
}