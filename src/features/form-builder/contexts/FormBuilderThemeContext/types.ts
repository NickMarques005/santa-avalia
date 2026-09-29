import { FormThemeColor, FormThemeConfig } from "@/features/form/types/form-theme.types";
import type { CollaborationActor, CollaborationEntry } from "@/shared/types/collaboration/collaboration.types";

export type FormBuilderThemeTargetType = "theme-sidebar" | "theme-block";

export interface FormBuilderThemeContextValue {
  theme: FormThemeConfig;
  isThemeSidebarOpen: boolean;
  setThemeColor: (color: FormThemeColor) => void;
  openThemeSidebar: () => void;
  closeThemeSidebar: () => void;
  toggleThemeSidebar: () => void;
  // Presence genérico (Socket.io, mesmo padrão de Settings) — quem mais
  // tem a sidebar de tema aberta agora. RDN Completo §4: Settings/Scoring/
  // Theme nunca usam Yjs awareness, mesmo mecanismo em todo lugar.
  otherActiveActors: CollaborationActor[];
  isSelfActive: boolean;
  // Presença por bloco (Fase 3, iguala o padrão já usado em Settings) —
  // ex: "cabeçalho do formulário" vs. "cor" dentro da sidebar de tema.
  entriesByObject: Map<string, CollaborationEntry<FormBuilderThemeTargetType>[]>;
  announceStart: (targetType: FormBuilderThemeTargetType, objectId: string) => void;
  announceStop: (objectId: string) => void;
}

export interface FormBuilderThemeProviderProps {
  children: React.ReactNode;
  initialTheme?: FormThemeConfig;
}