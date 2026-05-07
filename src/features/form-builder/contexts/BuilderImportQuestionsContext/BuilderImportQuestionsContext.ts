import { createContext } from "react";
import { BuilderImportQuestionsContextValue } from "./types";

export const BuilderImportQuestionsContext = createContext<BuilderImportQuestionsContextValue | null>(null);