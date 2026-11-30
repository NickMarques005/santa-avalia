import type { IconType } from "react-icons";
// builder-drag.types.ts
import { FormSection } from "@/features/form/types/form.types";
import { FormContent, FormContentType } from "@/features/form/types/form-content.types";
import { FormQuestionType } from "@/features/form/types/form-question-config.types";

// Tipos de drag & drop para o form builder
export type DragItemType = "section" | "content";

// Altura fixa do "ghost" (BuilderDropBackground) de um content item durante o
// drag — proposital: cards muito altos (ex. perguntas com grade/opções
// longas) tornam o drag difícil de controlar em telas menores se o ghost
// mantiver a altura real do card. Usado tanto pelo componente do ghost
// (BuilderContentItemBaseCard) quanto pela estratégia de ordenação
// (createBuilderSortingStrategy), que precisam concordar no MESMO valor —
// senão o espaço aberto pelo ghost e o deslocamento aplicado aos vizinhos
// ficam dessincronizados (ver histórico de bug em BuilderContentItemBaseCard).
export const CONTENT_GHOST_HEIGHT = 120;

// Altura fixa do "ghost" de uma SEÇÃO durante o drag — a seção inteira
// (sectionBadge + headerTitleCard) colapsa para o BuilderDropIndicator
// (`isSection`) enquanto arrastada (ver BuilderSectionCard), então esse
// valor precisa bater com a altura real desse indicador
// (BuilderDropIndicator.module.scss: `.dropIndicator.section` = 6px de
// altura + 16px de margin em cada lado = 38px). Usado pela estratégia de
// ordenação (createBuilderSortingStrategy) pro mesmo motivo do
// CONTENT_GHOST_HEIGHT acima — precisa concordar com o que está
// visualmente renderizado, não com a altura real (maior) da seção.
export const SECTION_GHOST_HEIGHT = 38;

// Representa uma seção sendo arrastada
export interface DragActiveSection {
  type: "section";
  sectionId?: string;
  id: string;
  data: FormSection;
}

// Representa um conteúdo (questão, imagem, etc) sendo arrastado
export interface DragActiveContent {
  type: "content";
  id: string; // contentId
  sectionId: string;
  contentType: FormContentType;
  data: FormContent;
}

// Item ativo durante o drag (pode ser seção ou conteúdo)
export type DragActiveItem = DragActiveSection | DragActiveContent | null;

// Representa um item da toolbox sendo arrastado
export interface DragActiveToolboxItem {
  type: "toolbox";
  fieldType: FormQuestionType;
  label: string;
  icon?: IconType;
}
export interface DragState {
  activeItem: DragActiveItem | null;
  activeToolboxItem: DragActiveToolboxItem | null;
  overId: string | null;
  overData: OverData | null;
  dropOverlayHeight: number | null;
  currentActiveId: string;
}

// Dados para drop de item da toolbox
export interface ToolboxDropData {
  fieldType: FormQuestionType;
  targetSectionId?: string;
  targetQuestionId?: string;
  insertBefore?: boolean;
}
export interface OverData {
  appendAfter?: boolean; // Indica se o drop é para "append" após o item alvo
  [key: string]: unknown;
}

// Tipos possíveis de ID parseado durante drag
export type BuilderDragParsedId = {
  type: "toolbox";
  fieldType: string;
} | {
  type: "section";
  sectionId: string;
} | {
  type: "content";
  sectionId: string;
  contentId: string;
} | {
  type: "section-empty";
  sectionId: string;
} | {
  type: "section-append";
  sectionId: string;
} | {
  type: "section-footer";
  sectionId: string;
} | null;
export interface PointerCoords {
  x: number;
  y: number;
}
export interface RectInfo {
  initial: ClientRect | null;
  translated: ClientRect | null;
}
export type BuilderCanvasRefElement = HTMLElement | HTMLDivElement | null;
export type BuilderCanvasRef = React.RefObject<BuilderCanvasRefElement>;

/* --------------------------------
 * Tipos de handlers de drag & drop
 * -------------------------------- */

// Resultado do handleDragStart
export interface DragStartResult {
  activeItem: DragActiveItem | null;
  activeToolboxItem: DragActiveToolboxItem | null;
  currentActiveId: string;
  dropOverlayHeight: number;
}

// Resultado do handleDragOver
export interface DragOverResult {
  overId: string | null;
  overData: OverData | null;
}

// Parâmetros para handleToolboxDrop
export interface ToolboxDropParams {
  fieldType: string;
  overIdLocal: string | null;
  overDataCurrent: OverData | null;
  sections: FormSection[];
  onDropField: (fieldType: string, targetSectionId?: string, targetItemId?: string) => void;
}

// Parâmetros para handleContentDrop
export interface ContentDropParams {
  activeParsed: BuilderDragParsedId;
  overIdLocal: string | null;
  overDataCurrent: OverData | null;
  sections: FormSection[];
  moveContent: (sectionId: string, contentId: string, targetIndex: number) => void;
  moveContentToSection: (contentId: string, targetSectionId: string, targetIndex: number) => void;
}

// Parâmetros para handleSectionReorder
export interface SectionReorderParams {
  activeParsed: BuilderDragParsedId;
  overIdLocal: string | null;
  sections: FormSection[];
  moveSection: (sectionId: string, newIndex: number) => void;
}

/* -----------------------------------------------
 * Tipos mapeados (ordenação global do formulário)
 * ----------------------------------------------- */

// Tipos de itens mapeados
export type MappedBuilderItemType = "section" | "content" | "section-empty" | "section-footer";
export interface MappedBuilderItem {
  id: string; // IDs compostos:
  // - "section:ID" (header da seção)
  // - "section-footer:ID" (footer da seção)
  // - "content:sectionId:contentId"
  // - "section-empty:sectionId"
  type: MappedBuilderItemType;
  sectionId: string;
  contentId?: string; // Para content items
  position?: "start" | "before" | "end"; // Para drop zones
  index: number; // Índice global na lista ordenada
}

// Tipos não-selecionáveis que devem ser pulados na navegação
export const NON_SELECTABLE_TYPES = ["section-footer", "section-empty"] as const;
export type NonSelectableBuilderItemType = (typeof NON_SELECTABLE_TYPES)[number];

// Type guard para tipos não-selecionáveis
export function isNonSelectableBuilderItemType(type: MappedBuilderItemType): type is NonSelectableBuilderItemType {
  return NON_SELECTABLE_TYPES.includes(type as NonSelectableBuilderItemType);
}