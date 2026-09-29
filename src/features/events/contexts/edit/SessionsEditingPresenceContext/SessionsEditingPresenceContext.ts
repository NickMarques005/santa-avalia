import { createContext } from "react";
import { SessionsEditingPresenceContextValue } from "./types";

export const SessionsEditingPresenceContext =
  createContext<SessionsEditingPresenceContextValue | null>(null);
