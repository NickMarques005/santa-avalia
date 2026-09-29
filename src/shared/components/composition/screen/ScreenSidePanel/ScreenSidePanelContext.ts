import { createContext } from "react";
import { ScreenSidePanelContextValue } from "./types";

export const ScreenSidePanelContext =
  createContext<ScreenSidePanelContextValue | null>(null);
