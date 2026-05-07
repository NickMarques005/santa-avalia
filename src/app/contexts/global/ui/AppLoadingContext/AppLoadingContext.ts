import { createContext } from "react";
import { AppLoadingContextValue } from "./types";

export const AppLoadingContext = createContext<AppLoadingContextValue | undefined>(
  undefined
);

AppLoadingContext.displayName = "AppLoadingContext";