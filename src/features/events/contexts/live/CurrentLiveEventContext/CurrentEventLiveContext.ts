import { createContext } from "react";
import type { CurrentEventLiveContextValue } from "./types";
export const CurrentEventLiveContext = createContext<CurrentEventLiveContextValue | null>(null);
