import { createContext } from "react";
import { CurrentEventContextValue } from "./types";

export const CurrentEventContext = createContext<CurrentEventContextValue | null>(null);