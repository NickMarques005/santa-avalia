import { createContext } from "react";
import { LinkProjectFormsContextValue } from "./types";

export const LinkProjectFormsContext =
  createContext<LinkProjectFormsContextValue | null>(null);
