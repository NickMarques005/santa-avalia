import { createContext } from "react";
import { BuilderSettingsContextValue } from "./types";

export const BuilderSettingsContext = createContext<BuilderSettingsContextValue | null>(null);