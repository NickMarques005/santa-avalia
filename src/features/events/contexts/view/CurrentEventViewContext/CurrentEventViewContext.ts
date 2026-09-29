import { createContext } from "react";
import type { CurrentEventViewContextValue } from "./types";
export const CurrentEventViewContext = createContext<CurrentEventViewContextValue | null>(null);