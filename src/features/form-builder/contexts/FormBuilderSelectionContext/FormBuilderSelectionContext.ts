import { createContext } from "react";
import { FormBuilderSelectionContextValue } from "./types";

export const FormBuilderSelectionContext = createContext<FormBuilderSelectionContextValue | null>(null);