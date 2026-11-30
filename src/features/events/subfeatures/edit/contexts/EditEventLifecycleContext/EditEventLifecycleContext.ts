import { createContext } from "react";
import { EditEventLifecycleContextValue } from "./types";

export const EditEventLifecycleContext =
  createContext<EditEventLifecycleContextValue | null>(null);
