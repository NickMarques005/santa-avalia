import { createContext } from "react";
import { AlterFormLinkedProjectsContextValue } from "./types";

export const AlterFormLinkedProjectsContext =
  createContext<AlterFormLinkedProjectsContextValue | null>(null);
