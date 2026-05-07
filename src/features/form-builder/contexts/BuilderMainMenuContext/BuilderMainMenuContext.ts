import { createContext } from "react";
import { BuilderMainMenuContextValue } from "./types";

export const BuilderMainMenuContext = createContext<BuilderMainMenuContextValue | null>(null);