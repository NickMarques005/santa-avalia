import { createContext } from "react";
import { CurrentBuildFormContextValue } from "./types";

export const CurrentBuildFormContext = createContext<CurrentBuildFormContextValue | null>(null);
