import { createContext } from "react";
import { EditEventInfoContextValue } from "./types";

export const EditEventInfoContext = createContext<EditEventInfoContextValue | null>(null);
