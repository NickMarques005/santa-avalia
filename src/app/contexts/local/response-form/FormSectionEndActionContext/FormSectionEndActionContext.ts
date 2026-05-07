import { createContext } from "react";
import { FormSectionEndActionContextValue } from "./types";

export const FormSectionEndActionContext =
  createContext<FormSectionEndActionContextValue | null>(null);

FormSectionEndActionContext.displayName = "FormSectionEndActionContext";