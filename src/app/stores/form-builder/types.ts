import type {
  Form,
  FormSection,
  FormHeader,
  SectionEndAction,
  SectionFlow,
} from "@/features/form/types/form.types";
import type {
  FormContent,
  FormQuestion,
  FormTitleDescription,
  FormImage,
  FormVideo,
} from "@/features/form/types/form-content.types";
import type { AcademicEvent } from "@/features/events/types/event.types";
import type { SelectedBuilderItem, SelectedQuestionOption } from "@/features/form-builder/types/form-builder-selection.types";
import { ChoiceOptionItem, FormQuestionType } from "@/features/form/types/form-question-config.types";
import { ClipboardItem } from "@/features/form-builder/types/form-builder-clipboard.types";
import {
  HistoryConfig,
  HistorySlice,
} from "@/shared/types/features/history/history.types";
import {
  FormBuilderHistoryAction,
  FormBuilderSelectionSnapshot,
  FormBuilderSnapshot,
} from "@/features/form-builder/types/form-builder-history.types";
import { FormThemeColor, FormThemeConfig } from "@/features/form/types/form-theme.types";
import { FormSettings } from "@/features/form/types/form-settings.types";
import { FormScoringConfig, GridWeightConfig, QuestionRubric, QuestionWeight, RubricLevel, SectionWeight } from "@/features/form/types/form-scoring.types";
import type {
  FormBuilderVersionEntry,
  FormBuilderVersionTrigger,
} from "@/features/form-builder/types/form-builder-version.types";

// Slice de dados do formulário
export type FormDataSlice = Form | null;

// Slice de seções
export interface SectionsSlice {
  sections: FormSection[];
}

// Slice de UI
export interface UISlice {
  isLoading: boolean;
  isLoadingRelated: boolean;
  isSaving: boolean;
  formNotFound: boolean;
  selectedItem: SelectedBuilderItem | null;
  selectedQuestionOption: SelectedQuestionOption | null;
  isDirty: boolean;
  hasUnsavedChanges: boolean;
  error: Error | null;
  /** Falso quando o servidor Yjs conectou este usuário só para ver (sem `canManageResources` no evento). */
  canEditStructure: boolean;
}

// Slice de dados relacionados
export interface RelatedDataSlice {
  relatedEvent: AcademicEvent | null;
}

// Slice de tema
export type ThemeSlice = FormThemeConfig;

// Slice de settings - agora é diretamente FormSettings, não aninhado
export interface SettingsSlice {
  settings: FormSettings;
}

// Slice de pontuação
export interface ScoringSlice {
  config: FormScoringConfig;
}

export interface SettingsActions {
  setSettings: (settings: FormSettings) => void;
  updateSetting: (settingKey: string, value: any) => void;
  getSetting: (settingKey: string) => any;
  resetSettings: () => void;
  getSettings: () => FormSettings;
}

// Actions de dados do formulário
export interface FormDataActions {
  setFormData: (form: Form | null) => void;
  updateTitle: (title: string) => void;
  updateDescription: (description: string) => void;
  updateMetadata: (
    updates: Partial<Pick<Form, "type" | "eventId" | "status">>
  ) => void;
  // Sincroniza só `status` localmente após publish/unpublish confirmado
  // pelo servidor — sem undo/redo, sem marcar dirty, sem autosave (ver
  // form-data.slice.ts).
  setFormStatus: (status: Form["status"]) => void;
  updateHeaderTitle: (title: string) => void;
  updateHeaderDescription: (description?: string) => void;
  updateHeaderBanner: (bannerUrl?: string, bannerImageId?: string | null) => void;
  updateHeaderImageReference: (
    imageReferenceUrl?: string,
    imageReferenceImageId?: string | null
  ) => void;
  updateHeader: (header: Partial<FormHeader>) => void;
  // Fonte gravável do `formSnapshotUrl` (thumbnail do form) — não passa por
  // undo/redo (mesmo tratamento de `updateSetting`, é metadado derivado),
  // mas dispara o autosave REST. Ver `checkpoint.helpers.ts` (`captureAndConfirmScreenshot`).
  // `silent`: só atualiza o store (sem marcar alteração nem disparar autosave) — vai junto no próximo save.
  setFormSnapshot: (
    snapshot: { url: string; imageId: string | null; contentHash?: string | null; sourceHash?: string | null } | null,
    options?: { silent?: boolean },
  ) => void;
}

// Actions de tema
export interface ThemeActions {
  setTheme: (theme: FormThemeConfig) => void;
  setThemeColor: (color: FormThemeColor) => void;
  getTheme: () => FormThemeConfig;
}

// Actions de seções
export interface SectionsActions {
  addSection: (title?: string, order?: number, recordToHistory?: boolean) => string; // Retorna o ID da seção criada
  addSectionAfter: (afterSectionId: string, title?: string, recordToHistory?: boolean) => string; // Retorna o ID da seção criada
  setSections: (newSections: FormSection[]) => void;
  setSectionsFromRemote: (newSections: FormSection[]) => void;
  updateSection: (sectionId: string, updates: Partial<FormSection>) => void;
  moveSection: (sectionId: string, newIndex: number) => void;
  removeSection: (sectionId: string) => void;
  removeMultipleSections: (sectionIds: string[], recordToHistory?: boolean) => void;
  duplicateSection: (sectionId: string) => void;
  duplicateMultipleSections: (sectionIds: string[], recordToHistory?: boolean) => string[]; // Retorna IDs das novas seções
  reorderSections: (sectionIds: string[]) => void;
  getSectionById: (sectionId: string) => FormSection | undefined;
  updateSectionEndAction: (sectionId: string, endAction: SectionEndAction) => void;
  // Fluxo "Após a seção X" (ações + regras por resposta). `undefined` volta ao comportamento padrão.
  updateSectionFlow: (sectionId: string, flow: SectionFlow | undefined) => void;
  resetAllEndActions: () => void;
  getSectionEndAction: (sectionId: string) => SectionEndAction;
}

// Actions de conteúdo (questions, title-description, image)
export interface ContentActions {
  // Questões
  addQuestion: (
    sectionId: string,
    questionType: FormQuestionType,
    order?: number
  ) => void;
  addQuestionAfter: (
    sectionId: string,
    afterItemId: string,
    questionType: FormQuestionType
  ) => void;
  addQuestionToSectionEnd: (
    sectionId: string,
    questionType: FormQuestionType
  ) => void;
  updateQuestion: (
    sectionId: string,
    questionId: string,
    updates: Partial<FormQuestion>
  ) => void;
  changeQuestionType: (
    sectionId: string,
    questionId: string,
    newType: FormQuestionType
  ) => void;
  toggleQuestionRequired: (sectionId: string, questionId: string) => void;

  // Título/Descrição
  addTitleDescription: (sectionId: string, order?: number) => void;
  addTitleDescriptionAfter: (sectionId: string, afterItemId: string) => void;
  updateTitleDescription: (
    sectionId: string,
    itemId: string,
    updates: Partial<FormTitleDescription>
  ) => void;

  // Imagem
  addImage: (sectionId: string, order?: number) => void;
  addImageAfter: (sectionId: string, afterItemId: string) => void;
  updateImage: (
    sectionId: string,
    itemId: string,
    updates: Partial<FormImage>
  ) => void;

  // Vídeo
  addVideo: (sectionId: string, order?: number) => void;
  addVideoAfter: (sectionId: string, afterItemId: string) => void;
  updateVideo: (
    sectionId: string,
    itemId: string,
    updates: Partial<FormVideo>
  ) => void;

  // Mover itens
  moveContent: (sectionId: string, itemId: string, newOrder: number) => void;
  moveContentToSection: (
    itemId: string,
    targetSectionId: string,
    targetOrder?: number
  ) => void;
  moveMultipleContentsToSection: (
    itemIds: string[],
    targetSectionId: string
  ) => void;

  // Ações Genéricas
  removeContent: (sectionId: string, itemId: string) => void;
  removeMultipleContents: (sectionId: string, itemIds: string[], recordToHistory?: boolean) => void;
  addContent: (
    sectionId: string,
    content: FormContent,
    afterItemId?: string
  ) => string | null;
  addMultipleContent: (
    sectionId: string,
    contents: FormContent[],
    afterItemId?: string,
    recordToHistory?: boolean
  ) => string[];
  duplicateContent: (sectionId: string, itemId: string) => void;
  duplicateMultipleContents: (sectionId: string, itemIds: string[], recordHistory?: boolean) => string[]; // Retorna IDs dos novos items
  reorderContent: (sectionId: string, itemIds: string[]) => void;
  getContentById: (
    sectionId: string,
    itemId: string
  ) => FormContent | undefined;
  getContentBySectionId: (sectionId: string) => FormContent[];
}

// Actions de deslocamento de itens
export interface DisplacementActions {
  moveSelectedItemUp: () => boolean;
  moveSelectedItemDown: () => boolean;
  canMoveSelectedItemUp: () => boolean;
  canMoveSelectedItemDown: () => boolean;
  moveSelectedQuestionOptionUp: () => boolean;
  moveSelectedQuestionOptionDown: () => boolean;
  canMoveSelectedQuestionOptionUp: () => boolean;
  canMoveSelectedQuestionOptionDown: () => boolean;
}

// Actions de UI
export interface UIActions {
  setLoading: (loading: boolean) => void;
  setLoadingRelated: (loading: boolean) => void;
  setSaving: (saving: boolean) => void;
  setFormNotFound: (notFound: boolean) => void;
  selectItem: (item: SelectedBuilderItem) => void;
  selectSection: (sectionId: string) => void;
  selectQuestion: (sectionId: string, questionId: string) => void;
  selectTitleDescription: (sectionId: string, itemId: string) => void;
  selectImage: (sectionId: string, itemId: string) => void;
  selectVideo: (sectionId: string, itemId: string) => void;
  setDirty: (dirty: boolean) => void;
  setError: (error: Error | null) => void;
  clearSelection: () => void;
  getTotalItemsCount: () => number;
  getSectionsCount: () => number;
  getSectionContentCount: (sectionId: string) => number;
  getTotalContentCount: () => number;
  isFormEmpty: () => boolean;
  isSectionEmpty: (sectionId: string) => boolean;
    selectQuestionOption: (option: SelectedQuestionOption | null) => void;
    clearQuestionOptionSelection: () => void;
    hasQuestionOptionSelected: () => boolean;
    getSelectedQuestionOption: () => SelectedQuestionOption | null;
    findSectionIdByQuestionId: (questionId: string) => string | null;
}

// Actions de dados relacionados
export interface RelatedDataActions {
  setRelatedEvent: (event: AcademicEvent | null) => void;
  loadRelatedData: () => Promise<void>;
}

// Actions de API
export interface ApiActions {
  /** `silent`: não liga `isLoading` (revalidação por trás, sem loader cheio). */
  loadForm: (formId: string, options?: { silent?: boolean }) => Promise<void>;
  refetchForm: () => Promise<void>;
  loadRelatedData: () => Promise<void>;
}

// Actions de persistência
export interface PersistenceActions {
  saveChanges: () => Promise<void>;
  discardChanges: () => void;
  enableAutoSave: () => void;
  disableAutoSave: () => void;
  getLastSavedAt: () => string | null;
}

// Actions de validação
export interface ValidationActions {
  validateForm: () => boolean;
  validateSection: (sectionId: string) => boolean;
  validateQuestion: (sectionId: string, questionId: string) => boolean;
  getValidationErrors: () => string[];
}

// Actions de inicialização e reset
export interface LifecycleActions {
  initialize: (formId: string | null) => Promise<void>;
  reset: () => void;
}

// Actions de pontuação
export interface ScoringActions {
  // Global
  updateScoringConfig: (updates: Partial<FormScoringConfig>) => void;
  toggleAutoDistribute: () => void;

  // Seções
  setSectionWeight: (sectionId: string, percentage: number) => void;
  enableSectionWeight: (sectionId: string) => void;
  disableSectionWeight: (sectionId: string) => void;
  distributeWeightsEquallyBetweenSections: () => void;
  normalizeSectionWeights: () => void;

  // Questões
  setQuestionWeight: (
    sectionId: string,
    questionId: string,
    percentage: number
  ) => void;
  enableQuestionWeight: (sectionId: string, questionId: string) => void;
  disableQuestionWeight: (sectionId: string, questionId: string) => void;
  distributeSectionQuestionWeightsEqually: (sectionId: string) => void;

  // Rubricas
  enableQuestionRubric: (sectionId: string, questionId: string) => void;
  disableQuestionRubric: (sectionId: string, questionId: string) => void;
  updateQuestionRubric: (
    sectionId: string,
    questionId: string,
    rubric: Partial<QuestionRubric>
  ) => void;
  addRubricLevel: (
    sectionId: string,
    questionId: string,
    level: Omit<RubricLevel, "id" | "order">
  ) => void;
  updateRubricLevel: (
    sectionId: string,
    questionId: string,
    levelId: string,
    updates: Partial<RubricLevel>
  ) => void;
  removeRubricLevel: (
    sectionId: string,
    questionId: string,
    levelId: string
  ) => void;
  reorderRubricLevels: (
    sectionId: string,
    questionId: string,
    levelIds: string[]
  ) => void;

  getScoringConfig: () => FormScoringConfig;
  getSectionWeight: (sectionId: string) => SectionWeight | undefined;
  getQuestionWeight: (
    sectionId: string,
    questionId: string
  ) => QuestionWeight | undefined;
  getQuestionRubric: (
    sectionId: string,
    questionId: string
  ) => QuestionRubric | undefined;
  calculateFormTotalPoints: () => number;
  validateScoring: () => {
    isValid: boolean;
    errors: string[];
    warnings: string[];
  };

  // Choice Option Weights (Multiple Choice, Checkboxes, Dropdown)
  setOptionWeight: (
    sectionId: string,
    questionId: string,
    optionId: string,
    points: number,
    isCorrect?: boolean
  ) => void;

  enableOptionWeights: (
    sectionId: string,
    questionId: string
  ) => void;

  disableOptionWeights: (
    sectionId: string,
    questionId: string
  ) => void;

  distributeOptionWeightsEqually: (
    sectionId: string,
    questionId: string
  ) => void;

  setCorrectOption: (
    sectionId: string,
    questionId: string,
    optionId: string,
    maxPoints: number
  ) => void;

  clearAllOptionWeights: (
    sectionId: string,
    questionId: string
  ) => void;

  // Grid Weights
  setGridCellWeight: (
    sectionId: string,
    questionId: string,
    rowId: string,
    colId: string,
    points: number
  ) => void;

  enableGridWeights: (
    sectionId: string,
    questionId: string
  ) => void;

  disableGridWeights: (
    sectionId: string,
    questionId: string
  ) => void;

  clearAllGridWeights: (
    sectionId: string,
    questionId: string
  ) => void;

  // Getters de pesos
  getOptionWeights: (
    sectionId: string,
    questionId: string
  ) => ChoiceOptionItem[] | undefined;

  getGridWeights: (
    sectionId: string,
    questionId: string
  ) => GridWeightConfig | undefined;

  hasOptionWeightsConfigured: (
    sectionId: string,
    questionId: string
  ) => boolean;

  hasGridWeightsConfigured: (
    sectionId: string,
    questionId: string
  ) => boolean;
}

// Actions de edição
export interface EditSelectionActions {
  setEditSelectionMode: (mode: "single" | "multiple") => void;
  selectEditItem: (item: SelectedBuilderItem, onComplete?: () => void) => void;
  addToEditSelection: (item: SelectedBuilderItem) => void;
  removeFromEditSelection: (itemId: string) => void;
  toggleEditSelection: (item: SelectedBuilderItem) => void;
  selectAllForEdit: (sectionId?: string) => void;
  setEditSelection: (items: SelectedBuilderItem[]) => void;
  selectEditRange: (targetItem: SelectedBuilderItem) => void;
  clearEditSelection: () => void;
  isEditSelected: (itemId: string) => boolean;
  getEditSelectedCount: () => number;
  getEditSelectedItems: () => SelectedBuilderItem[];
  canSelectMultipleForEdit: () => boolean;
  getEditSelectionMode: () => "single" | "multiple";
}

export interface EditSelectionSlice {
  mode: "single" | "multiple";
  selectedItems: SelectedBuilderItem[];
  lastSelectedId: string | null;
  anchorId: string | null;
}

export interface ClipboardSlice {
  items: ClipboardItem[];
  operation: "copy" | "cut" | null;
  sourceContext: {
    sectionId: string | null;
  } | null;
}

export interface ClipboardActions {
  setClipboard: (
    items: ClipboardItem[],
    operation: "copy" | "cut",
    sourceContext: ClipboardSlice["sourceContext"]
  ) => void;
  clearClipboard: () => void;
  copyItemsToClipboard: (itemIds: string[], sectionId?: string) => void;
  cutItemsToClipboard: (itemIds: string[], sectionId?: string) => void;
  hasClipboardContent: () => boolean;
  getClipboardOperation: () => "copy" | "cut" | null;
  getClipboardItems: () => ClipboardItem[];
  getClipboardItemCount: () => number;
  canPaste: () => boolean;
  canPasteIntoSection: (targetSectionId: string) => boolean;
  canPasteAsNewSection: () => boolean;
  isItemBeingCut: (itemId: string) => boolean;
  getCutItemIds: () => string[];
}

export interface EditActions {
  copy: () => void;
  cut: () => void;
  paste: (targetSectionId?: string, position?: "end" | "start") => void;
  duplicate: () => void;
  deleteSelected: () => void;
  selectAll: () => void;
  selectAllInSection: (sectionId: string) => void;
  deselectAll: () => void;
  pasteSections: (
    items: ClipboardItem[],
    operation: "copy" | "cut" | null,
    position: "end" | "start"
  ) => void;
  pasteContents: (
    items: ClipboardItem[],
    targetSectionId: string,
    operation: "copy" | "cut" | null,
    position: "end" | "start"
  ) => void;
  pasteSectionsAfter: (afterSectionId: string) => void;
  pasteSectionsBefore: (beforeSectionId: string) => void;
  pasteAfterItem: (afterItemId: string, targetSectionId: string) => void;
  pasteBeforeItem: (beforeItemId: string, targetSectionId: string) => void;
  removeClipboardSourceItems: () => void;
  importFormQuestions: (
    sections: Array<{
      title: string;
      isNewSection: boolean;
      targetSectionId?: string;
      afterSectionId?: string;
      afterContentId?: string;
      contents: FormContent[];
    }>
  ) => void;
  // Aplica um form inteiro (template, Google Form) numa entrada só do histórico.
  applyFormSource: (source: ApplyFormSourceInput) => void;
}

// Só os campos presentes são aplicados; o painel de aplicação decide quais entram.
export interface ApplyFormSourceInput {
  sections: FormSection[];
  mode: "append" | "replace";
  header?: Partial<FormHeader>;
  themeColor?: FormThemeColor;
  settings?: FormSettings;
}

export type BuilderHistorySlice = HistorySlice<
  FormBuilderSnapshot,
  FormBuilderSelectionSnapshot
>;

export interface BuilderHistoryActions {
  // Recording - assinatura específica para Form Builder
  recordState: (action: FormBuilderHistoryAction) => void;
  startRecording: () => void;
  stopRecording: () => void;
  pauseRecording: () => void;
  resumeRecording: () => void;

  // Navigação
  undo: () => void;
  redo: () => void;

  // Queries
  canUndo: () => boolean;
  canRedo: () => boolean;
  getHistorySize: () => { past: number; future: number };

  // Gerenciamento
  clearHistory: () => void;
  clearFuture: () => void;

  // Checkpoints
  createCheckpoint: () => string;
  restoreCheckpoint: (checkpointId: string) => void;

  updateConfig: (config: Partial<HistoryConfig>) => void;
}

// Estado completo do Form Builder Store
export interface FormBuilderState {
  formData: FormDataSlice;
  sections: SectionsSlice;
  theme: ThemeSlice,
  ui: UISlice;
  relatedData: RelatedDataSlice;
  editSelection: EditSelectionSlice;
  clipboard: ClipboardSlice;
  history: BuilderHistorySlice;
  settings: SettingsSlice;
  scoring: ScoringSlice;
}

// Histórico de versões restauráveis — ver `versioning.actions.ts` e
// `form-builder-version.types.ts`. Distinto de `BuilderHistoryActions`
// (undo/redo de sessão) e do log de auditoria (planejado à parte).
export interface VersioningActions {
  /** Atualiza só o screenshot (sem versão) — sobe imagem só se o topo do form mudou visualmente. */
  refreshFormSnapshot: () => Promise<void>;
  captureVersionSnapshot: (
    trigger: FormBuilderVersionTrigger,
    options?: { force?: boolean },
  ) => Promise<FormBuilderVersionEntry | null>;
  restoreVersion: (versionId: string) => Promise<void>;
  /** ISO da última vez que uma versão foi de fato CRIADA (não reaproveitada/pulada pelo throttle) — ver `SaveAndVersionStatus`. */
  getLastVersionCreatedAt: () => string | null;
}

// Todas as actions do Form Builder
export interface FormBuilderActions
  extends FormDataActions,
    SectionsActions,
    ThemeActions,
    ContentActions,
    DisplacementActions,
    UIActions,
    RelatedDataActions,
    ApiActions,
    PersistenceActions,
    ValidationActions,
    LifecycleActions,
    EditSelectionActions,
    ClipboardActions,
    EditActions,
    SettingsActions,
    ScoringActions,
    BuilderHistoryActions,
    VersioningActions {}

// Store completo (State + Actions)
export type FormBuilderStore = FormBuilderState & FormBuilderActions;

// Dados de persistência
export interface PersistenceMetadata {
  lastSavedAt: string | null;
  autoSaveEnabled: boolean;
  saveInterval: number;
}

// Payload para atualizar formulário na API
export interface UpdateFormPayload {
  formId: string;
  title?: string;
  description?: string;
  sections?: FormSection[];
  status?: Form["status"];
}
