import { createContext } from "react";
import { AuthSessionContextType } from "./types";

export const AuthSessionContext = createContext<AuthSessionContextType | null>(null);
