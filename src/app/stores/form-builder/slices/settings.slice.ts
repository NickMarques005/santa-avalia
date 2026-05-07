import { StateCreator } from "zustand";
import type { SettingsActions, SettingsSlice } from "../types";
import { get as lodashGet, set as lodashSet, cloneDeep } from "lodash";
import {
  DEFAULT_FORM_SETTINGS,
  type FormSettings,
} from "@/shared/types/features/form/form-settings.types";
import type { FormBuilderStore } from "../types";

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

  updateSetting: (settingKey: string, value: any) => {
    set((state) => {
      const currentSettings: FormSettings = state.settings.settings;

      const newSettings = cloneDeep(currentSettings);
      lodashSet(newSettings, settingKey, value);
      return {
        ...state,
        settings: {
          settings: newSettings,
        }
      };
    });
  },

  getSetting: (settingKey: string) => {
    const state = get();
    const currentSettings: FormSettings = state.settings.settings;
    return lodashGet(currentSettings, settingKey);
  },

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
