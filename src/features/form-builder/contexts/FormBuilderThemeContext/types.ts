import { FormThemeColor, FormThemeConfig } from "@/shared/types/form/form-theme.types";
import type { CollaborationActor, CollaborationEntry } from "@/shared/types/collaboration/collaboration.types";

export type FormBuilderThemeTargetType = "theme-sidebar" | "theme-block";

export interface FormBuilderThemeContextValue {
  theme: FormThemeConfig;
  isThemeSidebarOpen: boolean;
  setThemeColor: (color: FormThemeColor) => void;
  openThemeSidebar: () => void;
  closeThemeSidebar: () => void;
  toggleThemeSidebar: () => void;
  // Quem mais está com a sidebar de tema aberta. Settings, Scoring e Theme usam presença via Socket.io,
  // nunca o awareness do Yjs.
  otherActiveActors: CollaborationActor[];
  isSelfActive: boolean;
  // Presença por bloco (mesmo padrão de Settings) —
  // ex: "cabeçalho do formulário" vs. "cor" dentro da sidebar de tema.
  entriesByObject: Map<string, CollaborationEntry<FormBuilderThemeTargetType>[]>;
  announceStart: (targetType: FormBuilderThemeTargetType, objectId: string) => void;
  announceStop: (objectId: string) => void;
}

export interface FormBuilderThemeProviderProps {
  children: React.ReactNode;
  initialTheme?: FormThemeConfig;
}