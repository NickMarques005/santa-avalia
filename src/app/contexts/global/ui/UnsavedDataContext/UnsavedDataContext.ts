import { createContext } from "react";
import { UnsavedDataContextValue } from "./types";

export const UnsavedDataContext = createContext<UnsavedDataContextValue | undefined>(undefined);

