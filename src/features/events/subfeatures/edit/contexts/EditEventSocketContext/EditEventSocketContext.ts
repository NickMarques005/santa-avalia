import { createContext } from "react";
import { EditEventSocketContextValue } from "./types";

export const EditEventSocketContext = createContext<EditEventSocketContextValue | null>(null);
