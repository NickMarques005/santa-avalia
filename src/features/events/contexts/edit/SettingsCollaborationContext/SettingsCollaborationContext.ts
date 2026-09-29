import { createContext } from "react";
import { SettingsCollaborationContextValue } from "./types";

export const SettingsCollaborationContext =
  createContext<SettingsCollaborationContextValue | null>(null);
