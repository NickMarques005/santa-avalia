import { createContext } from "react";
import { EventGroupChatContextType } from "./types";

export const EventGroupChatContext = createContext<EventGroupChatContextType | undefined>(undefined);
