import { createContext } from "react";
import { CurrentEditEventContextValue } from "./types";

export const CurrentEditEventContext = createContext<CurrentEditEventContextValue | null>(null);
