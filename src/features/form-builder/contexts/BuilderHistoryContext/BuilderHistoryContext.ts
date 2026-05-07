import { createContext } from "react";
import type { BuilderHistoryContextValue } from "./types";

export const BuilderHistoryContext =
  createContext<BuilderHistoryContextValue | null>(null);