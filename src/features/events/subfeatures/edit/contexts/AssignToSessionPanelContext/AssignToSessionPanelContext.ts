import { createContext } from "react";
import { AssignToSessionPanelContextValue } from "./types";

export const AssignToSessionPanelContext =
  createContext<AssignToSessionPanelContextValue | null>(null);
