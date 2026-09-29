import { createContext } from "react";
import { EditEventCreateFormContextValue } from "./types";

export const EditEventCreateFormContext =
  createContext<EditEventCreateFormContextValue | null>(null);
