import { createContext } from "react";
import { EditEventProjectDetailContextValue } from "./types";

export const EditEventProjectDetailContext =
  createContext<EditEventProjectDetailContextValue | null>(null);
