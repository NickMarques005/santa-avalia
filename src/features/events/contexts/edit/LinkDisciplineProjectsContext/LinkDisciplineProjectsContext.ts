import { createContext } from "react";
import { LinkDisciplineProjectsContextValue } from "./types";

export const LinkDisciplineProjectsContext =
  createContext<LinkDisciplineProjectsContextValue | null>(null);
