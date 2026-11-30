import { createContext } from "react";
import { InfoEditingPresenceContextValue } from "./types";

export const InfoEditingPresenceContext =
  createContext<InfoEditingPresenceContextValue | null>(null);
