import { createContext } from "react";
import { ResponseFormValidationContextValue } from "./types";

export const ResponseFormValidationContext =
  createContext<ResponseFormValidationContextValue | null>(null);

ResponseFormValidationContext.displayName = "ResponseFormValidationContext";