import { FormStatus, FormType, FormUser } from "./form.types";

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
// ordenado por lastEditedAt
export interface RecentFormItemData {
  formId: string;
  title: string;
  type: FormType;
  status: FormStatus;
  eventId?: string;
  eventName?: string;
  fieldCount: number;
  lastEditedAt: string;
}

export interface CompactFormView {
  id: string;
  title: string;
  avatarUrl?: string;
}