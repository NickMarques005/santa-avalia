import { createContext } from "react";
import type { EventRoomContextValue } from "./types";

export const EventRoomContext = createContext<EventRoomContextValue | undefined>(undefined);
