import { createContext } from "react";
import { SessionsDndContextValue } from "./types";

export const SessionsDndContext = createContext<SessionsDndContextValue | null>(null);
