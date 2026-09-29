import type { StateCreator } from "zustand";
import type {
  BuilderHistoryActions,
  BuilderHistorySlice,
  FormBuilderStore,
} from "../types";
import type { Form } from "@/features/form/types/form.types";
import {
  createHistoryId,
  DEFAULT_HISTORY_CONFIG,
  MAX_HISTORY_SIZE,
} from "@/shared/types/features/history/history.types";
import {
  FormBuilderSelectionSnapshot,
  FormBuilderSnapshot,
} from "@/features/form-builder/types/form-builder-history.types";
import { getFormYjsConnection } from "../yjs/formYjsConnection";
import { triggerFormBuilderAutoSave } from "../actions/persistence.actions";

/**
 * Undo/redo de formulários `type: "event"` não passa por aqui — RDN
 * Completo §5: troca pra `Y.UndoManager`, escopado no `sectionsMap` do
 * Y.Doc (ver `yjs/formYjsConnection.ts`), pra resolver nativamente "só
 * desfazer as próprias ações sem conflitar com colaborador" via
 * `trackedOrigins` por `userId`. `HistorySlice` (snapshot completo, abaixo)
 * continua sendo o mecanismo real só pra `type: "single"`.
 *
 * `undo()`/`redo()` do Y.UndoManager só mutam o Y.Doc — quem reflete isso
 * de volta no Zustand é o listener `observeDeep` registrado na conexão
 * (ver o provider que chama `connectFormYjs`), o mesmo caminho usado pra
 * updates remotos de outros colaboradores. Nenhum `restoreSnapshot` aqui.
 *
 * `getHistorySize()` abaixo já lê `undoStack.length`/`redoStack.length` do
 * Y.UndoManager pra forms `event` (mesmo padrão de `canUndo`/`canRedo`) —
 * `BuilderHistoryContext` precisa chamar `getHistorySize()` diretamente
 * (não selecionar `history.past.length`/`history.future.length` via
 * Zustand), senão volta a ficar parado em 0 pra `event`.
 */
function getEventFormUndoManager(state: FormBuilderStore) {
  if (state.formData?.type !== "event") return null;
  const connection = getFormYjsConnection();
  if (!connection || connection.formId !== state.formData.id) return null;
  return connection.undoManager;
}

// Estado inicial do histórico do form builder
const initialState: BuilderHistorySlice = {
  past: [],
  future: [],
  currentCheckpoint: null,
  isRecording: true,
  isPaused: false,
  config: {
    ...DEFAULT_HISTORY_CONFIG,
    maxSize: MAX_HISTORY_SIZE,
  },
};

// Cria um snapshot COMPLETO do formulário
const createSnapshot = (state: FormBuilderStore): FormBuilderSnapshot => {
  if (!state.formData) {
    return {
      formData: null,
      sections: [],
      theme: undefined,
    };
  }

  const syncedFormData: Form = {
    ...state.formData,
    sections: state.sections.sections,
  };

  return {
    formData: syncedFormData,
    sections: state.sections.sections,
    theme: state.theme,
  };
};

// Cria snapshot de seleção
const createSelectionSnapshot = (
  state: FormBuilderStore
): FormBuilderSelectionSnapshot => ({
  uiSelectedItem: state.ui.selectedItem,
  editSelectedItems: state.editSelection.selectedItems,
  editSelectionMode: state.editSelection.mode,
});

// Restaura o snapshot
const restoreSnapshot = (
  set: Parameters<StateCreator<FormBuilderStore>>[0],
  snapshot: FormBuilderSnapshot
) => {
  set((state) => {
    console.log("[restoreSnapshot] 🔄 Aplicando snapshot:", {
      hasFormData: !!snapshot.formData,
      sectionsCount: snapshot.sections.length,
      formTitle: snapshot.formData?.title,
    });

    if (!snapshot.formData) {
      return {
        ...state,
        formData: null,
        sections: { sections: [] },
        ui: {
          ...state.ui,
          isDirty: true,
          hasUnsavedChanges: true,
        },
      };
    }

    return {
      ...state,
      formData: snapshot.formData,
      sections: {
        sections: snapshot.formData.sections,
      },
      theme: snapshot.theme,
      ui: {
        ...state.ui,
        isDirty: true,
        hasUnsavedChanges: true,
      },
    };
  });
};

// Restaura snapshot de seleção
const restoreSelection = (
  set: Parameters<StateCreator<FormBuilderStore>>[0],
  selection: FormBuilderSelectionSnapshot | null
) => {
  if (!selection) return;

  set((state) => ({
    ...state,
    ui: {
      ...state.ui,
      selectedItem: selection.uiSelectedItem,
    },
    editSelection: {
      ...state.editSelection,
      selectedItems: selection.editSelectedItems,
      mode: selection.editSelectionMode,
    },
  }));
};

export const createHistorySlice: StateCreator<
  FormBuilderStore,
  [],
  [],
  { history: BuilderHistorySlice } & BuilderHistoryActions
> = (set, get) => ({
  history: initialState,

  // Grava snapshot após a ação ser executada
  // O snapshot representa o estado RESULTANTE da ação
  recordState: (action) => {
    const state = get();

    // Forms "event" usam Y.UndoManager (ver getEventFormUndoManager acima)
    // — gravar snapshots completos aqui seria trabalho e memória
    // desperdiçados, já que undo()/redo() nunca leem `history.past/future`
    // pra esse tipo de formulário.
    if (state.formData?.type === "event") return;

    console.log("[recordState] 📝 Gravando estado:", {
      type: action.type,
      description: action.description,
      isRecording: state.history.isRecording,
      isPaused: state.history.isPaused,
    });

    if (!state.history.isRecording || state.history.isPaused) {
      console.warn("[recordState] ⚠️ Gravação desabilitada ou pausada");
      return;
    }

    // Captura snapshot do estado ATUAL (APÓS a ação)
    const snapshot = createSnapshot(state);
    const selectionSnapshot = state.history.config.enableSelection
      ? createSelectionSnapshot(state)
      : null;

    const historyState = {
      id: createHistoryId(),
      timestamp: action.timestamp,
      action,
      snapshot,
      selectionSnapshot,
    };

    set((s) => {
      const { past, config } = s.history;
      let newPast = [...past, historyState];

      if (newPast.length > config.maxSize) {
        newPast = newPast.slice(newPast.length - config.maxSize);
      }

      console.log("[recordState] Gravado! Histórico:", newPast.length);

      return {
        history: {
          ...s.history,
          past: newPast,
          future: [], // Limpa future
        },
      };
    });
  },

  startRecording: () => {
    set((state) => ({
      history: {
        ...state.history,
        isRecording: true,
        isPaused: false,
      },
    }));
  },

  stopRecording: () => {
    set((state) => ({
      history: {
        ...state.history,
        isRecording: false,
      },
    }));
  },

  pauseRecording: () => {
    set((state) => ({
      history: {
        ...state.history,
        isPaused: true,
      },
    }));
  },

  resumeRecording: () => {
    set((state) => ({
      history: {
        ...state.history,
        isPaused: false,
      },
    }));
  },

  // UNDO: Restaura o snapshot anterior ao último gravado
  undo: () => {
    const state = get();

    const yjsUndoManager = getEventFormUndoManager(state);
    if (yjsUndoManager) {
      if (!yjsUndoManager.canUndo()) {
        console.warn("[undo] Não há estados suficientes para desfazer (Y.UndoManager)");
        return;
      }
      yjsUndoManager.undo();
      return;
    }

    const { past } = state.history;

    // Precisa ter pelo menos 2 snapshots para fazer undo
    // (snapshot inicial + pelo menos 1 ação)
    if (past.length <= 1) {
      console.warn("[undo] Não há estados suficientes para desfazer");
      return;
    }

    const targetIndex = past.length - 2;
    const targetState = past[targetIndex];
    const lastState = past[past.length - 1];

    console.log("[undo] ↶ Desfazendo:", {
      action: lastState.action.type,
      description: lastState.action.description,
      voltandoPara: targetState.action.description,
    });

    // Pausa recording
    get().pauseRecording();

    // Restaura snapshot anterior
    restoreSnapshot(set, targetState.snapshot);
    if (targetState.selectionSnapshot) {
      restoreSelection(set, targetState.selectionSnapshot);
    }

    // Move último para future
    set((s) => ({
      history: {
        ...s.history,
        past: s.history.past.slice(0, -1),
        future: [lastState, ...s.history.future],
      },
    }));

    // Resume recording
    get().resumeRecording();

    // undo() não passa por recordHistory (está em HISTORY_IGNORE_ACTIONS,
    // de propósito, pra não empilhar um novo snapshot) — então precisa
    // disparar o autosave REST diretamente, mesmo tratamento usado em
    // settings.slice.ts (updateSetting/resetSettings).
    triggerFormBuilderAutoSave(get(), false);

    console.log("[undo] Desfeito! Histórico:", {
      past: get().history.past.length,
      future: get().history.future.length,
    });
  },

  /**
   * REDO: Restaura o primeiro snapshot do future
   */
  redo: () => {
    const state = get();

    const yjsUndoManager = getEventFormUndoManager(state);
    if (yjsUndoManager) {
      if (!yjsUndoManager.canRedo()) {
        console.warn("[redo] Não há estados para refazer (Y.UndoManager)");
        return;
      }
      yjsUndoManager.redo();
      return;
    }

    const { future } = state.history;

    if (future.length === 0) {
      console.warn("[redo] ⚠️ Não há estados para refazer");
      return;
    }

    const nextState = future[0];

    console.log("[redo] ↷ Refazendo:", {
      action: nextState.action.type,
      description: nextState.action.description,
    });

    // Pausa recording
    get().pauseRecording();

    // Restaura snapshot do future
    restoreSnapshot(set, nextState.snapshot);
    if (nextState.selectionSnapshot) {
      restoreSelection(set, nextState.selectionSnapshot);
    }

    // Move do future para past
    set((s) => ({
      history: {
        ...s.history,
        past: [...s.history.past, nextState],
        future: s.history.future.slice(1),
      },
    }));

    // Resume recording
    get().resumeRecording();

    // Mesmo motivo do undo() acima: redo() não passa por recordHistory,
    // então precisa disparar o autosave REST diretamente.
    triggerFormBuilderAutoSave(get(), false);

    console.log("[redo] Refeito! Histórico:", {
      past: get().history.past.length,
      future: get().history.future.length,
    });
  },

  /**
   * Só pode fazer undo se tem snapshot inicial + pelo menos 1 ação
   */
  canUndo: () => {
    const state = get();
    const yjsUndoManager = getEventFormUndoManager(state);
    if (yjsUndoManager) return yjsUndoManager.canUndo();

    // Precisa ter pelo menos 2 snapshots:
    // 1. Snapshot inicial
    // 2. Pelo menos uma ação do usuário
    return state.history.past.length > 1;
  },

  canRedo: () => {
    const state = get();
    const yjsUndoManager = getEventFormUndoManager(state);
    if (yjsUndoManager) return yjsUndoManager.canRedo();

    return state.history.future.length > 0;
  },

  getHistorySize: () => {
    const state = get();
    const yjsUndoManager = getEventFormUndoManager(state);
    if (yjsUndoManager) {
      return {
        past: yjsUndoManager.undoStack.length,
        future: yjsUndoManager.redoStack.length,
      };
    }

    const { past, future } = state.history;
    return { past: past.length, future: future.length };
  },

  clearHistory: () => {
    set((state) => ({
      history: {
        ...state.history,
        past: [],
        future: [],
        currentCheckpoint: null,
      },
    }));
  },

  clearFuture: () => {
    set((state) => ({
      history: {
        ...state.history,
        future: [],
      },
    }));
  },

  createCheckpoint: () => {
    const checkpointId = createHistoryId();

    set((state) => ({
      history: {
        ...state.history,
        currentCheckpoint: checkpointId,
      },
    }));

    return checkpointId;
  },

  restoreCheckpoint: (checkpointId) => {
    const { past } = get().history;
    const checkpointIndex = past.findIndex((s) => s.id === checkpointId);

    if (checkpointIndex === -1) {
      console.warn(`[restoreCheckpoint] Checkpoint não encontrado`);
      return;
    }

    const checkpointState = past[checkpointIndex];

    get().pauseRecording();
    restoreSnapshot(set, checkpointState.snapshot);

    if (checkpointState.selectionSnapshot) {
      restoreSelection(set, checkpointState.selectionSnapshot);
    }

    set((s) => ({
      history: {
        ...s.history,
        past: s.history.past.slice(0, checkpointIndex + 1),
        future: [],
      },
    }));

    get().resumeRecording();
  },

  updateConfig: (config) => {
    set((state) => ({
      history: {
        ...state.history,
        config: {
          ...state.history.config,
          ...config,
        },
      },
    }));
  },
});

export const resetHistorySlice = (
  set: Parameters<StateCreator<FormBuilderStore>>[0]
) => {
  set((state) => ({
    ...state,
    history: {
      ...initialState,
      isRecording: true,
    },
  }));
};
