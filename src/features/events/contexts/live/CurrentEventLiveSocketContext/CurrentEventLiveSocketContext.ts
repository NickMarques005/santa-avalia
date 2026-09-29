import { createContext } from "react";
import type { CurrentEventLiveSocketContextValue } from "./types";

export const CurrentEventLiveSocketContext = createContext<CurrentEventLiveSocketContextValue | null>(null);
