import { createContext } from "react";
import { EditEventCreateProjectContextValue } from "./types";

export const EditEventCreateProjectContext =
  createContext<EditEventCreateProjectContextValue | null>(null);
