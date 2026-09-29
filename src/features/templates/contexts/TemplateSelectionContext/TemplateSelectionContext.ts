import { createContext } from "react";
import { TemplateSelectionContextValue } from "./types";

export const TemplateSelectionContext =
  createContext<TemplateSelectionContextValue | null>(null);
