import { createContext } from "react";
import type { LiveLifecycleContextValue } from "./types";

export const LiveLifecycleContext = createContext<LiveLifecycleContextValue | null>(null);
