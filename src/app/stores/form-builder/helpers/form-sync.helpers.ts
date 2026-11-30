import type { FormBuilderStore, UISlice } from "../types";
import type {
  Form,
  FormSection,
} from "@/shared/types/form/form.types";

/**
 * Flags de dirty para mutações de seções/conteúdo.
 *
 * Em `type:"event"` a estrutura salva pelo Y.Doc (WebSocket + IndexedDB) e nunca entra no PATCH REST. Se
 * marcasse `isDirty`/`hasUnsavedChanges`, nenhum PATCH viria limpar as flags e o aviso de "dados não salvos"
 * ficaria preso. Então preserva o valor atual: continua true se havia edição REST pendente, false se não.
 *
 * Em `type:"single"` marca true, porque o PATCH é o único jeito de salvar a estrutura.
 */
export const structuralDirtyFlags = (
  state: FormBuilderStore
): Pick<UISlice, "isDirty" | "hasUnsavedChanges"> =>
  state.formData?.type === "event"
    ? { isDirty: state.ui.isDirty, hasUnsavedChanges: state.ui.hasUnsavedChanges }
    : { isDirty: true, hasUnsavedChanges: true };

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
      ...structuralDirtyFlags(state),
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

  return true;
};
