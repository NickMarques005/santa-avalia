import { createContext } from "react";
import { UserRouteVerificationContextType } from "./types";

export const UserRouteVerificationContext = createContext<UserRouteVerificationContextType>(
  {} as UserRouteVerificationContextType
);