import { createContext } from "react";
import type { BuilderClipboardMenuContextValue } from "./types";

export const BuilderClipboardMenuContext =
  createContext<BuilderClipboardMenuContextValue | null>(null);

BuilderClipboardMenuContext.displayName = "BuilderClipboardMenuContext";