import { createContext } from "react";
import { AutoSaveContextValue } from "./types";

export const AutoSaveContext = createContext<AutoSaveContextValue | null>(null);

AutoSaveContext.displayName = "AutoSaveContext";