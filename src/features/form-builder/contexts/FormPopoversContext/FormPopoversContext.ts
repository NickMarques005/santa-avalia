import { createContext } from "react";
import { FormPopoversContextValue } from "./types";

export const FormPopoversContext = createContext<FormPopoversContextValue | null>(null);