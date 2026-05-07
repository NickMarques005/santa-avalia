import { createContext } from "react";
import { SubmitConfirmationContextValue } from "./types";

export const SubmitConfirmationContext = createContext<SubmitConfirmationContextValue | null>(null);

SubmitConfirmationContext.displayName = "SubmitConfirmationContext";