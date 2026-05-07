import { createContext } from "react";
import { FormBuilderMappingContextValue } from "./types";

export const FormBuilderMappingContext = createContext<FormBuilderMappingContextValue | null>(null);