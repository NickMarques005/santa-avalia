import { useFormBuilderStore as useStore } from "../index";
import { useEffect, useMemo, useRef, useState } from "react";
import type { FormContent } from "@/features/form/types/form-content.types";
import type { AutoSaveStatus } from "@/features/form/types/form.response.types";
import { formatHourFromISOString } from "@/shared/utils/date/formatDate";

// Hook padrão de acesso ao Form Builder Store
export const useFormBuilderStore = useStore;

// Hook para acessar apenas as actions do formulário
export const useFormBuilderActions = () => {
  const initialize = useStore((state) => state.initialize);
  const reset = useStore((state) => state.reset);
  const loadForm = useStore((state) => state.loadForm);
  const refetchForm = useStore((state) => state.refetchForm);
  const saveChanges = useStore((state) => state.saveChanges);
  const discardChanges = useStore((state) => state.discardChanges);
  const enableAutoSave = useStore((state) => state.enableAutoSave);
  const disableAutoSave = useStore((state) => state.disableAutoSave);
  const validateForm = useStore((state) => state.validateForm);
  const validateSection = useStore((state) => state.validateSection);
  const validateQuestion = useStore((state) => state.validateQuestion);
  const getValidationErrors = useStore((state) => state.getValidationErrors);

  return useMemo(
    () => ({
      initialize,
      reset,
      loadForm,
      refetchForm,
      saveChanges,
      discardChanges,
      enableAutoSave,
      disableAutoSave,
      validateForm,
      validateSection,
      validateQuestion,
      getValidationErrors,
    }),
    [
      initialize,
      reset,
      loadForm,
      refetchForm,
      saveChanges,
      discardChanges,
      enableAutoSave,
      disableAutoSave,
      validateForm,
      validateSection,
      validateQuestion,
      getValidationErrors,
    ]
  );
};

// Hook para trabalhar com uma seção específica
export const useSection = (sectionId: string) => {
  const section = useStore(
    (state) => state.sections.sections.find((s) => s.id === sectionId) ?? null
  );

  const updateSection = useStore((state) => state.updateSection);
  const removeSection = useStore((state) => state.removeSection);
  const duplicateSection = useStore((state) => state.duplicateSection);
  const validateSection = useStore((state) => state.validateSection);

  // Actions de conteúdo
  const addQuestion = useStore((state) => state.addQuestion);
  const addTitleDescription = useStore((state) => state.addTitleDescription);
  const addImage = useStore((state) => state.addImage);

  return useMemo(
    () => ({
      section,
      updateSection: (updates: Parameters<typeof updateSection>[1]) =>
        updateSection(sectionId, updates),
      removeSection: () => removeSection(sectionId),
      duplicateSection: () => duplicateSection(sectionId),
      validateSection: () => validateSection(sectionId),
      // Content actions
      addQuestion: (type: Parameters<typeof addQuestion>[1], order?: number) =>
        addQuestion(sectionId, type, order),
      addTitleDescription: (order?: number) =>
        addTitleDescription(sectionId, order),
      addImage: (order?: number) =>
        addImage(sectionId, order),
    }),
    [
      section,
      updateSection,
      removeSection,
      duplicateSection,
      validateSection,
      addQuestion,
      addTitleDescription,
      addImage,
      sectionId,
    ]
  );
};

// Hook para trabalhar com uma questão específica
export const useQuestion = (sectionId: string, questionId: string) => {
  const question = useStore((state) => {
    const section = state.sections.sections.find((s) => s.id === sectionId);
    const content = section?.content.find((c) => c.id === questionId);
    return content?.type === 'question' ? content : null;
  });

  const updateQuestion = useStore((state) => state.updateQuestion);
  const removeContent = useStore((state) => state.removeContent);
  const duplicateContent = useStore((state) => state.duplicateContent);
  const changeQuestionType = useStore((state) => state.changeQuestionType);
  const toggleQuestionRequired = useStore((state) => state.toggleQuestionRequired);
  const validateQuestion = useStore((state) => state.validateQuestion);

  return useMemo(
    () => ({
      question,
      updateQuestion: (updates: Parameters<typeof updateQuestion>[2]) =>
        updateQuestion(sectionId, questionId, updates),
      removeQuestion: () => removeContent(sectionId, questionId),
      duplicateQuestion: () => duplicateContent(sectionId, questionId),
      changeQuestionType: (newType: Parameters<typeof changeQuestionType>[2]) =>
        changeQuestionType(sectionId, questionId, newType),
      toggleRequired: () => toggleQuestionRequired(sectionId, questionId),
      validateQuestion: () => validateQuestion(sectionId, questionId),
    }),
    [
      question,
      updateQuestion,
      removeContent,
      duplicateContent,
      changeQuestionType,
      toggleQuestionRequired,
      validateQuestion,
      sectionId,
      questionId,
    ]
  );
};

// Hook para trabalhar com title-description
export const useTitleDescription = (sectionId: string, itemId: string) => {
  const item = useStore((state) => {
    const section = state.sections.sections.find((s) => s.id === sectionId);
    const content = section?.content.find((c) => c.id === itemId);
    return content?.type === 'title-description' ? content : null;
  });

  const updateTitleDescription = useStore((state) => state.updateTitleDescription);
  const removeContent = useStore((state) => state.removeContent);
  const duplicateContent = useStore((state) => state.duplicateContent);

  return useMemo(
    () => ({
      item,
      updateTitleDescription: (updates: Parameters<typeof updateTitleDescription>[2]) =>
        updateTitleDescription(sectionId, itemId, updates),
      removeTitleDescription: () => removeContent(sectionId, itemId),
      duplicateTitleDescription: () => duplicateContent(sectionId, itemId),
    }),
    [
      item,
      updateTitleDescription,
      removeContent,
      duplicateContent,
      sectionId,
      itemId,
    ]
  );
};

// Hook para trabalhar com image
export const useImage = (sectionId: string, itemId: string) => {
  const item = useStore((state) => {
    const section = state.sections.sections.find((s) => s.id === sectionId);
    const content = section?.content.find((c) => c.id === itemId);
    return content?.type === 'image' ? content : null;
  });

  const updateImage = useStore((state) => state.updateImage);
  const removeContent = useStore((state) => state.removeContent);
  const duplicateContent = useStore((state) => state.duplicateContent);

  return useMemo(
    () => ({
      item,
      updateImage: (updates: Parameters<typeof updateImage>[2]) =>
        updateImage(sectionId, itemId, updates),
      removeImage: () => removeContent(sectionId, itemId),
      duplicateImage: () => duplicateContent(sectionId, itemId),
    }),
    [
      item,
      updateImage,
      removeContent,
      duplicateContent,
      sectionId,
      itemId,
    ]
  );
};

// Hook genérico para trabalhar com qualquer tipo de conteúdo
export const useContent = (sectionId: string, itemId: string) => {
  const content = useStore((state) => {
    const section = state.sections.sections.find((s) => s.id === sectionId);
    return section?.content.find((c) => c.id === itemId) ?? null;
  });

  const removeContent = useStore((state) => state.removeContent);
  const duplicateContent = useStore((state) => state.duplicateContent);
  const moveContent = useStore((state) => state.moveContent);

  return useMemo(
    () => ({
      content,
      removeContent: () => removeContent(sectionId, itemId),
      duplicateContent: () => duplicateContent(sectionId, itemId),
      moveContent: (newOrder: number) => moveContent(sectionId, itemId, newOrder),
    }),
    [
      content,
      removeContent,
      duplicateContent,
      moveContent,
      sectionId,
      itemId,
    ]
  );
};

// Hook para obter todo o conteúdo de uma seção
export const useSectionContent = (sectionId: string): FormContent[] => {
  return useStore((state) => {
    const section = state.sections.sections.find((s) => s.id === sectionId);
    return section?.content ?? [];
  });
};

// Hook para estados de loading
export const useFormBuilderLoading = () => {
  // Selectors separados (não um objeto literal) — mesmo motivo do fix em
  // BuildFormTemplatesPage.tsx: useSyncExternalStore compara o snapshot por
  // referência, e um `=> ({...})` novo a cada chamada nunca bate, causando
  // loop infinito de render.
  const isLoading = useStore((state) => state.ui.isLoading);
  const isSaving = useStore((state) => state.ui.isSaving);
  const isLoadingRelated = useStore((state) => state.ui.isLoadingRelated);

  return useMemo(
    () => ({ isLoading, isSaving, isLoadingRelated }),
    [isLoading, isSaving, isLoadingRelated],
  );
};

// Hook para estado de mudanças
export const useFormBuilderChanges = () => {
  const isDirty = useStore((state) => state.ui.isDirty);
  const hasUnsavedChanges = useStore((state) => state.ui.hasUnsavedChanges);
  const lastSavedAt = useStore((state) => state.getLastSavedAt());

  return useMemo(
    () => ({ isDirty, hasUnsavedChanges, lastSavedAt }),
    [isDirty, hasUnsavedChanges, lastSavedAt],
  );
};

// Hook para status do badge de salvamento (idle/saving/saved/error)
export const useFormBuilderSaveStatus = (): {
  status: AutoSaveStatus;
  lastSavedAt: string | null;
} => {
  const isSaving = useStore((state) => state.ui.isSaving);
  const error = useStore((state) => state.ui.error);
  const lastSavedAtIso = useStore((state) => state.getLastSavedAt());

  const [status, setStatus] = useState<AutoSaveStatus>("idle");
  const wasSavingRef = useRef(false);
  const hideTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (isSaving) {
      wasSavingRef.current = true;
      if (hideTimeoutRef.current) {
        clearTimeout(hideTimeoutRef.current);
        hideTimeoutRef.current = null;
      }
      setStatus("saving");
      return;
    }

    // Só reage à transição saving -> idle (nunca salvou ainda nesta sessão)
    if (!wasSavingRef.current) return;
    wasSavingRef.current = false;

    setStatus(error ? "error" : "saved");
    hideTimeoutRef.current = setTimeout(
      () => setStatus("idle"),
      error ? 3000 : 4000,
    );
  }, [isSaving, error]);

  useEffect(
    () => () => {
      if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
    },
    [],
  );

  return {
    status,
    lastSavedAt: lastSavedAtIso ? formatHourFromISOString(lastSavedAtIso) : null,
  };
};

/**
 * Hook para o indicador de "nova versão criada" — visível por alguns
 * segundos toda vez que `getLastVersionCreatedAt()` muda de valor (uma
 * versão foi de fato criada, não só reaproveitada/pulada pelo throttle de
 * 2h). Mesmo padrão de auto-hide de `useFormBuilderSaveStatus`, mas
 * disparado por MUDANÇA de valor em vez de uma transição de estado
 * booleana (não existe um "idle -> criando -> criado", só o timestamp final).
 */
export const useFormBuilderVersionStatus = (): { visible: boolean } => {
  const lastVersionCreatedAt = useStore((state) => state.getLastVersionCreatedAt());

  const [visible, setVisible] = useState(false);
  // Inicializa com o valor já presente no mount (em vez de `null`) — esse
  // timestamp é um módulo global, não escopado ao form aberto, então sem
  // isso qualquer entrada no builder após UMA versão já ter sido criada na
  // sessão (em qualquer form) disparava o badge na hora, sem uma versão
  // nova de fato ter sido criada agora.
  const lastSeenRef = useRef<string | null>(lastVersionCreatedAt);
  const hideTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!lastVersionCreatedAt || lastVersionCreatedAt === lastSeenRef.current) return;
    lastSeenRef.current = lastVersionCreatedAt;

    if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
    setVisible(true);
    hideTimeoutRef.current = setTimeout(() => setVisible(false), 4000);
  }, [lastVersionCreatedAt]);

  useEffect(
    () => () => {
      if (hideTimeoutRef.current) clearTimeout(hideTimeoutRef.current);
    },
    [],
  );

  return { visible };
};

// Hook para seleção (item ativo)
export const useFormBuilderSelection = () => {
  const selectedItem = useStore((state) => state.ui.selectedItem);
  const selectSection = useStore((state) => state.selectSection);
  const selectQuestion = useStore((state) => state.selectQuestion);
  const selectTitleDescription = useStore((state) => state.selectTitleDescription);
  const selectImage = useStore((state) => state.selectImage);
  const selectItem = useStore((state) => state.selectItem);
  const clearSelection = useStore((state) => state.clearSelection);

  return useMemo(
    () => ({
      selectedItem,
      selectSection,
      selectQuestion,
      selectTitleDescription,
      selectImage,
      selectItem,
      clearSelection,
    }),
    [selectedItem, selectSection, selectQuestion, selectTitleDescription, selectImage, selectItem, clearSelection],
  );
};