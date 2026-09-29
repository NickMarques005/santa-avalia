import { createContext } from "react";
import { FormGlobalSettingsContextValue } from "./types";

export const FormGlobalSettingsContext =
  createContext<FormGlobalSettingsContextValue | null>(null);
