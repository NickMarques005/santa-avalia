import { createContext } from "react";
import { PrintContextValue } from "./types";

export const PrintContext = createContext<PrintContextValue | undefined>(undefined);