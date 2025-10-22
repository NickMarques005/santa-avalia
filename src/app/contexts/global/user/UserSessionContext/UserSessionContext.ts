import { createContext } from "react";
import { UserSessionContextValue } from "./types";

export const UserSessionContext = createContext<UserSessionContextValue | null>(null);