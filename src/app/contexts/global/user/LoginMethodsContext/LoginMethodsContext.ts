import { createContext } from "react";
import { LoginMethodsContextType } from "./types";

export const LoginMethodsContext = createContext<LoginMethodsContextType | undefined>(undefined);
