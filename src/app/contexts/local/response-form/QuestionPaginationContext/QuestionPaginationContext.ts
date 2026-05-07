import { createContext } from "react";
import { QuestionPaginationContextValue } from "./types";

export const QuestionPaginationContext = createContext<QuestionPaginationContextValue | null>(null);

QuestionPaginationContext.displayName = "QuestionPaginationContext";