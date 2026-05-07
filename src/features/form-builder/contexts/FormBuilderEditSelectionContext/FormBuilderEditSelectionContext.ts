import { createContext } from "react";
import type { FormBuilderEditSelectionContextValue } from "./types";

export const FormBuilderEditSelectionContext = 
  createContext<FormBuilderEditSelectionContextValue | null>(null);