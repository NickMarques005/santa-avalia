import { createContext } from "react";
import { EditEventDisciplineDetailContextValue } from "./types";

export const EditEventDisciplineDetailContext =
  createContext<EditEventDisciplineDetailContextValue | null>(null);
