import { createContext } from "react";
import { EditFormAssignmentContextValue } from "./types";

export const EditFormAssignmentContext =
  createContext<EditFormAssignmentContextValue | null>(null);
