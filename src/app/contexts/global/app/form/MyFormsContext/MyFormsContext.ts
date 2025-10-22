import { createContext } from "react";
import { MyFormsContextType } from "./types";

export const MyFormsContext = createContext<MyFormsContextType | undefined>(undefined);
