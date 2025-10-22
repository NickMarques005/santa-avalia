import { createContext } from "react";
import { MyEventsContextType } from "./types";

export const MyEventsContext = createContext<MyEventsContextType | undefined>(undefined);
