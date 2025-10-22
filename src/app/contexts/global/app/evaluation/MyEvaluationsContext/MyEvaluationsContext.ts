import { createContext } from "react";
import { MyEvaluationsContextType } from "./types";

export const MyEvaluationsContext = createContext<MyEvaluationsContextType | undefined>(undefined);
