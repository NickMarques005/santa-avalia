import { createContext } from "react";
import { MembersCollaborationContextValue } from "./types";

export const MembersCollaborationContext =
  createContext<MembersCollaborationContextValue | null>(null);
