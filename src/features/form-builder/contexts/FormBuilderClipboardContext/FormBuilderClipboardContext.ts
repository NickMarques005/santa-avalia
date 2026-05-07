import { createContext } from "react";
import type { FormBuilderClipboardContextValue } from "./types";

export const FormBuilderClipboardContext =
  createContext<FormBuilderClipboardContextValue | null>(null);
