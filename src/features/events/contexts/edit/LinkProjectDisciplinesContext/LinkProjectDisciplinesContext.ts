import { createContext } from "react";
import { LinkProjectDisciplinesContextValue } from "./types";

export const LinkProjectDisciplinesContext =
  createContext<LinkProjectDisciplinesContextValue | null>(null);
