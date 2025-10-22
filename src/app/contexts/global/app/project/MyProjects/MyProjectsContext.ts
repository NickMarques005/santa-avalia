import { createContext } from "react";
import { MyProjectsContextType } from "./types";

export const MyProjectsContext = createContext<MyProjectsContextType | undefined>(undefined);
