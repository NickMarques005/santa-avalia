import { createContext } from "react";
import { BuilderShortcutContextValue } from "./types";

export const BuilderShortcutContext = createContext<BuilderShortcutContextValue | null>(null);