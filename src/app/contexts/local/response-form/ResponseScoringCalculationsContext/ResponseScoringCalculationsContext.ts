import { createContext } from "react";
import { ResponseScoringCalculationsContextValue } from "./types";

export const ResponseScoringCalculationsContext = createContext<ResponseScoringCalculationsContextValue | null>(null);

ResponseScoringCalculationsContext.displayName = "ResponseScoringCalculationsContext";