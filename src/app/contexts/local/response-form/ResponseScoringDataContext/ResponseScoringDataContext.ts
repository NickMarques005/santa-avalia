import { createContext } from "react";
import { ResponseScoringDataContextValue } from "./types";

export const ResponseScoringDataContext = createContext<ResponseScoringDataContextValue | null>(null);