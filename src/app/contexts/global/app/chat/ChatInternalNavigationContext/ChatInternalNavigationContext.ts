import { createContext } from "react";
import { ChatInternalNavigationContextType } from "./types";

export const ChatInternalNavigationContext = createContext<ChatInternalNavigationContextType | undefined>(undefined);