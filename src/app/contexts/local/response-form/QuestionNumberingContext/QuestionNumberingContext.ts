import { createContext } from "react";
import { QuestionNumberingContextValue } from "./types";

export const QuestionNumberingContext = createContext<QuestionNumberingContextValue | null>(null);

QuestionNumberingContext.displayName = "QuestionNumberingContext";