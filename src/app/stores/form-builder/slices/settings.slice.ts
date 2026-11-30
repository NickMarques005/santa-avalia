import { StateCreator } from "zustand";
import type { SettingsActions, SettingsSlice } from "../types";
import lodashGet from "lodash/get";
import lodashSet from "lodash/set";
import cloneDeep from "lodash/cloneDeep";
import {
  DEFAULT_FORM_SETTINGS,
  type FormSettings,
} from "@/features/form/types/form-settings.types";
import type { FormBuilderStore } from "../types";
import { triggerFormBuilderAutoSave } from "../actions/persistence.actions";

const initialState = {
  settings: DEFAULT_FORM_SETTINGS,
};

export const createSettingsSlice: StateCreator<
  FormBuilderStore,
  [],
  [],
  { settings: SettingsSlice } & SettingsActions
> = (set, get) => ({
  // State - agora é flat, não aninhado
  settings: initialState,

  // Actions
  setSettings: (newSettings: FormSettings) => {
    set((state) => {
      return {
        ...state,
        settings: {
          settings: newSettings,
        },
      };
    });
  },

  updateSetting: (settingKey: string, value: unknown) => {
    set((state) => {
      const currentSettings: FormSettings = state.settings.settings;

      const newSettings = cloneDeep(currentSettings);
      lodashSet(newSettings, settingKey, value);
      return {
        ...state,
        settings: {
          settings: newSettings,
        },
        ui: {
          ...state.ui,
          isDirty: true,
          hasUnsavedChanges: true,
        },
      };
    });

    // Settings não entra no undo/redo (não está em HISTORY_ACTION_MAP,
    // decisão implícita já existente antes desta mudança) — mas ainda
    // precisa disparar o autosave REST, daí a chamada direta em vez de
    // passar por `recordHistory`.
    triggerFormBuilderAutoSave(get(), false);
  },

  getSetting: (settingKey: string) => {
    const state = get();
    const currentSettings: FormSettings = state.settings.settings;
    return lodashGet(currentSettings, settingKey);
  },

  // NB: também usado como fallback de hidratação em `loadForm` quando o
  // form carregado não tem settings salvas ainda — por isso não marca
  // `hasUnsavedChanges`/dispara autosave aqui (mesmo tratamento que
  // `setSettings`/`setTheme`, que são hidratação pura). Se no futuro
  // existir um botão de "restaurar padrão" explícito pro usuário, ele
  // deve chamar `updateSetting`/`triggerFormBuilderAutoSave` por conta
  // própria após resetar, não mudar esta action.
  resetSettings: () => {
    set((state) => {
      return {
        ...state,
        settings: {
          settings: DEFAULT_FORM_SETTINGS,
        },
      };
    });
  },

  getSettings: () => {
    const state = get();
    return state.settings.settings;
  },
});

export const resetSettingsSlice = (
  set: Parameters<StateCreator<FormBuilderStore>>[0]
) => {
  set((state) => ({
    ...state,
    settings: {
      settings: DEFAULT_FORM_SETTINGS,
    },
  }));
};
