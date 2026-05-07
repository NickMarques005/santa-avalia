import { createContext } from "react";
import { QuestionShuffleContextValue } from "./types";

export const QuestionShuffleContext = createContext<QuestionShuffleContextValue | null>(null);

QuestionShuffleContext.displayName = "QuestionShuffleContext";