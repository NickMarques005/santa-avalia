import { createContext } from "react";
import { FormExportSelectionContextValue } from "./types";

export const FormExportSelectionContext =
  createContext<FormExportSelectionContextValue | null>(null);
