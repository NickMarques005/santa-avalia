import { createContext } from "react";
import type { PublicProjectDetailsContextValue } from "./types";

export const PublicProjectDetailsContext =
  createContext<PublicProjectDetailsContextValue | null>(null);