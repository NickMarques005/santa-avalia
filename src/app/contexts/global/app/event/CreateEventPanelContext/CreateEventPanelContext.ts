import { createContext } from "react";
import { CreateEventPanelContextValue } from "./types";

export const CreateEventPanelContext =
  createContext<CreateEventPanelContextValue | null>(null);
