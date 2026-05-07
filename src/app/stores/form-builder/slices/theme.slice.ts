import type { StateCreator } from "zustand";
import type { FormBuilderStore, ThemeActions } from "../types";
import type {
  FormThemeColor,
  FormThemeConfig,
} from "@/shared/types/features/form/form-theme.types";
import { recordHistory } from "../middlewares/history.middleware";

const initialState: FormThemeConfig = {
  color: "blue", // Tema padrão
};

/**
 * Slice de tema do formulário
 * Gerencia cores e personalização do form builder
 */
export const createThemeSlice: StateCreator<
  FormBuilderStore,
  [],
  [],
  { theme: FormThemeConfig } & ThemeActions
> = (set, get) => ({
  theme: initialState,

  /**
   * Define tema completo
   * Usado ao carregar formulário
   */
  setTheme: (theme: FormThemeConfig) => {
    set((state) => ({
      ...state,
      theme: {
        ...state.theme,
        ...theme,
      },
    }));
  },

  // Altera cor do tema
  setThemeColor: function (color: FormThemeColor) {
    const currentTheme = get().theme;

    // Executa ação
    set((state) => ({
      ...state,
      theme: {
        ...currentTheme,
        color,
      },
      ui: {
        ...state.ui,
        isDirty: true,
        hasUnsavedChanges: true,
      },
    }));

    // Grava no histórico após execução
    recordHistory(get(), "setThemeColor", [color], undefined);
  },

  // Retorna tema atual
  getTheme: () => {
    return get().theme;
  },
});

// Reset do slice
export const resetThemeSlice = (
  set: Parameters<StateCreator<FormBuilderStore>>[0]
) => {
  set((state) => ({
    ...state,
    theme: initialState,
  }));
};