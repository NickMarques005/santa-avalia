import { createContext } from "react";
import { AddDisciplineTemplatesContextValue } from "./types";

export const AddDisciplineTemplatesContext =
  createContext<AddDisciplineTemplatesContextValue | null>(null);
