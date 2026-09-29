import { createContext } from "react";
import { ResourcesCollaborationContextValue } from "./types";

export const ResourcesCollaborationContext =
  createContext<ResourcesCollaborationContextValue | null>(null);
