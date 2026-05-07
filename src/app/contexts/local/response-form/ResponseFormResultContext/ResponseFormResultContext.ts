import { createContext } from "react";
import { ResponseFormResultContextValue } from "./types";

export const ResponseFormResultContext =
  createContext<ResponseFormResultContextValue | null>(null);

