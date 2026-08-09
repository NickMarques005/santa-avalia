import { createContext } from "react";
import { SignOutContextType } from "./types";

export const SignOutContext = createContext<SignOutContextType | null>(null);
