import { createContext } from "react";
import { ViewedProfileContextType } from "./types";

export const ViewedProfileContext = createContext<ViewedProfileContextType | undefined>(undefined);