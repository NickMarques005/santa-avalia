import { createContext } from "react";
import { EditEventFormDetailContextValue } from "./types";

export const EditEventFormDetailContext =
  createContext<EditEventFormDetailContextValue | null>(null);
