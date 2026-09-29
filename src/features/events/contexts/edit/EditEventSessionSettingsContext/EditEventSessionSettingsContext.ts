import { createContext } from "react";
import { EditEventSessionSettingsContextValue } from "./types";

export const EditEventSessionSettingsContext =
  createContext<EditEventSessionSettingsContextValue | null>(null);
