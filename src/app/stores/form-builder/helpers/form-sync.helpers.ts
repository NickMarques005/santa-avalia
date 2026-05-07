import type { FormBuilderStore } from "../types";
import type {
  Form,
  FormSection,
} from "@/shared/types/features/form/form.types";

/**
 * HELPER CENTRALIZADO: Sincroniza sections com formData
 *
 * Este é o ÚNICO lugar onde a sincronização deve acontecer
 * Garante que formData.sections sempre está atualizado
 */
export const syncFormDataWithSections = (
  currentFormData: Form | null,
  updatedSections: FormSection[]
): Form | null => {
  if (!currentFormData) {
    return null;
  }

  return {
    ...currentFormData,
    sections: updatedSections,
  };
};

/**
 * HELPER: Atualiza state completo com sections sincronizadas
 *
 * Usa este helper em TODAS as operações que modificam sections
 */
export const updateStateWithSections = (
  state: FormBuilderStore,
  updatedSections: FormSection[],
  additionalUpdates?: Partial<FormBuilderStore>
): Partial<FormBuilderStore> => {
  const syncedFormData = syncFormDataWithSections(
    state.formData,
    updatedSections
  );

  return {
    ...state,
    formData: syncedFormData,
    sections: {
      sections: updatedSections,
    },
    ui: {
      ...state.ui,
      isDirty: true,
      hasUnsavedChanges: true,
    },
    ...additionalUpdates,
  };
};

/**
 * HELPER: Verifica se formData e sections estão sincronizados
 * Útil para debug
 */
export const validateFormDataSync = (state: FormBuilderStore): boolean => {
  if (!state.formData) {
    return state.sections.sections.length === 0;
  }

  const formDataSections = state.formData.sections;
  const stateSections = state.sections.sections;

  if (formDataSections.length !== stateSections.length) {
    console.error("[validateFormDataSync] ❌ Tamanho diferente:", {
      formData: formDataSections.length,
      state: stateSections.length,
    });
    return false;
  }

  // Verifica se IDs batem
  const formDataIds = formDataSections.map((s) => s.id).sort();
  const stateIds = stateSections.map((s) => s.id).sort();

  const idsMatch = formDataIds.every((id, index) => id === stateIds[index]);

  if (!idsMatch) {
    console.error("[validateFormDataSync] ❌ IDs diferentes:", {
      formData: formDataIds,
      state: stateIds,
    });
    return false;
  }

  console.log("[validateFormDataSync] ✅ FormData e sections sincronizados");
  return true;
};

/**
 * HELPER: Log de debug para verificar estado
 */
export const debugFormBuilderState = (
  state: FormBuilderStore,
  label?: string
) => {
  const prefix = label ? `[${label}]` : "[FormBuilderState]";

  console.group(`${prefix} 🔍 Debug State`);
  console.log("formData:", {
    id: state.formData?.id,
    title: state.formData?.title,
    sectionsCount: state.formData?.sections.length ?? 0,
  });
  console.log("sections.sections:", {
    count: state.sections.sections.length,
    ids: state.sections.sections.map((s) => s.id),
  });
  console.log("history:", {
    past: state.history.past.length,
    future: state.history.future.length,
    isRecording: state.history.isRecording,
    isPaused: state.history.isPaused,
  });
  console.log("isSynced:", validateFormDataSync(state));
  console.groupEnd();
};
