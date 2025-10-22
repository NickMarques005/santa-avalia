import { createContext } from "react";
import { PendingEventsContextType } from "./types";

export const PendingEventsContext = createContext<PendingEventsContextType | undefined>(undefined);