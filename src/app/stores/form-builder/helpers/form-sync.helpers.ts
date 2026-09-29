import type { FormBuilderStore, UISlice } from "../types";
import type {
  Form,
  FormSection,
} from "@/features/form/types/form.types";

/**
 * HELPER: Flags de dirty para mutações de sections/content.
 *
 * Em forms `type:"event"` essa estrutura já sincroniza pro Y.Doc a cada
 * mutação (`yjsSync.middleware.ts`) e persiste via WebSocket + IndexedDB
 * (RDN Completo §4/§7) — nunca entra no PATCH REST (`persistence.actions.ts`
 * exclui `sections` do payload pra `event`, e `triggerFormBuilderAutoSave`
 * pula o autosave REST pra mudança estrutural em form `event`). Forçar
 * `isDirty`/`hasUnsavedChanges` pra `true` nesse caso deixava o aviso de
 * "dados não salvos" (`UnsavedDataProvider`) preso pra sempre: nada nunca
 * dispara o PATCH que resetaria essas flags. Por isso aqui simplesmente
 * preserva o valor atual (uma mudança já não-REST não pode "sujar" nem
 * "limpar" esse estado) — se já havia uma edição REST pendente (título,
 * settings, etc.), continua true até o autosave dela resolver; se não havia
 * nenhuma, permanece false, refletindo a realidade (Yjs já cobriu).
 *
 * Em `type:"single"` mantém o comportamento de sempre: força `true`, já que
 * é o único jeito de persistir a estrutura (não tem Yjs cobrindo nada).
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
