import { createContext } from "react";
import { LiveEventsContextValue } from "./types";

export const LiveEventsContext = createContext<LiveEventsContextValue | undefined>(undefined);
