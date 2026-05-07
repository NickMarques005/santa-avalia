import { createContext } from "react";
import type { PublicEventDetailsContextValue } from "./types";

export const PublicEventDetailsContext =
  createContext<PublicEventDetailsContextValue | null>(null);