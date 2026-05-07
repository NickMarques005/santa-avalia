import { createContext } from "react";
import { ResponseFormCleaningContextValue } from "./types";

export const ResponseFormCleaningContext = createContext<
  ResponseFormCleaningContextValue | undefined
>(undefined);

ResponseFormCleaningContext.displayName = "ResponseFormCleaningContext";