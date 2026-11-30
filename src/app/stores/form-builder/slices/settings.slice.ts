import { StateCreator } from "zustand";
import type { SettingsActions, SettingsSlice } from "../types";
import lodashGet from "lodash/get";
import lodashSet from "lodash/set";
import cloneDeep from "lodash/cloneDeep";
import {
  DEFAULT_FORM_SETTINGS,
  type FormSettings,
} from "@/shared/types/form/form-settings.types";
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
  // Flat: o slice é o próprio FormSettings.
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

    // Settings não entram no undo/redo (fora do HISTORY_ACTION_MAP), mas precisam disparar o autosave REST;
    // por isso a chamada direta em vez de `recordHistory`.
    triggerFormBuilderAutoSave(get(), false);
  },

  getSetting: (settingKey: string) => {
    const state = get();
    const currentSettings: FormSettings = state.settings.settings;
    return lodashGet(currentSettings, settingKey);
  },

  // Também serve de hidratação em `loadForm` quando o form não tem settings salvas, por isso não marca
  // `hasUnsavedChanges` nem dispara autosave (igual a `setSettings`/`setTheme`). Um "restaurar padrão"
  // acionado pelo usuário deve chamar `updateSetting`/`triggerFormBuilderAutoSave` por conta própria.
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
