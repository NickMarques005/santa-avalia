import { createContext } from "react";
import { ToolboxDndContextValue } from "./types";

export const ToolboxDndContext = createContext<ToolboxDndContextValue>({
  activeToolboxItem: null,
});