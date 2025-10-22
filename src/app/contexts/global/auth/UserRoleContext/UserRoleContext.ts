import { createContext } from "react";
import { UserRoleContextType } from "./types";

export const UserRoleContext = createContext<UserRoleContextType | undefined>(undefined);