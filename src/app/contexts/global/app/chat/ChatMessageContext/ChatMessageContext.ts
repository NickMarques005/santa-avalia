import { createContext } from "react";
import { ChatMessageContextType } from "./types";

export const ChatMessageContext = createContext<ChatMessageContextType | undefined>(undefined);