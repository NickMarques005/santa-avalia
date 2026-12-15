import type { CollaborationActor } from "@/shared/types/collaboration/collaboration.types";
import type { FormQuestionType } from "@/shared/types/form/form-question-config.types";

/**
 * Schema do awareness do form builder: cobre os 4 tipos de card do canvas
 * (question/image/title-description e section) e o cabeçalho do form
 * (`form-header`, id = formId: título/descrição do cabeçalho e o nome na barra).
 */
export type FormBuilderTargetType =
  | "section"
  | "question"
  | "image"
  | "video"
  | "title-description"
  | "form-header";
export type FormBuilderField = "title" | "description" | "options" | "config" | "name";

export interface FormBuilderAwarenessState {
  actor: CollaborationActor;
  color: string;
  focusedItem?: {
    type: FormBuilderTargetType;
    id: string;
    field?: FormBuilderField;
  };
  dragging?: FormBuilderDraggingState;
}

/**
 * Preview de drag remoto. Nunca é um cursor
 * persistente: só existe enquanto `dragging` está definido, publicado
 * durante um drag ativo (canvas ou toolbox) e limpo no drop/cancel.
 */
export type FormBuilderDragPreviewKind =
  | "section"
  | "question"
  | "image"
  | "video"
  | "title-description"
  | "toolbox-field";

export interface FormBuilderDragPreviewItem {
  id: string; // sectionId/contentId, ou o fieldType no caso de toolbox
  kind: FormBuilderDragPreviewKind;
  label: string;
  // Só definido quando kind === "question" — tipo real da questão (ex.
  // "multiple_choice"), usado pra escolher o mesmo ícone do toolbox/dropdown
  // de tipos no stack de preview remoto (RemoteDragStackOverlay), em vez de
  // um ícone genérico de "questão".
  fieldType?: FormQuestionType;
}

export interface FormBuilderDraggingState {
  source: "toolbox" | "canvas";
  items: FormBuilderDragPreviewItem[];
  // Só definido quando o drag é de uma SEÇÃO inteira — id da seção sendo
  // arrastada. Cards de conteúdo (question/image/title-description) checam
  // este campo (contra o próprio sectionId) pra saber que devem se
  // esmaecer junto, mesmo sem estar individualmente em `items` (que nesse
  // caso já lista o conteúdo da seção, não a seção em si).
  sectionId?: string;
  // Coordenada relativa ao conteúdo do canvas (inclui scroll), não ao
  // viewport bruto — ver builderDragCoords.helpers.ts pra conversão.
  pointer: { x: number; y: number };
}
