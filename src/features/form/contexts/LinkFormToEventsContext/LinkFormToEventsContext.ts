import { createContext } from "react";
import { LinkFormToEventsContextValue } from "./types";

export const LinkFormToEventsContext =
  createContext<LinkFormToEventsContextValue | null>(null);
