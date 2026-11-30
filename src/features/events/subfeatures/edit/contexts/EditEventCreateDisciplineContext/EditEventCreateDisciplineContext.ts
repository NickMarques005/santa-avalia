import { createContext } from "react";
import { EditEventCreateDisciplineContextValue } from "./types";

export const EditEventCreateDisciplineContext =
  createContext<EditEventCreateDisciplineContextValue | null>(null);
