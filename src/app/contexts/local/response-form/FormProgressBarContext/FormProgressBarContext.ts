import { createContext } from "react";
import { FormProgressBarContextValue } from "./types";

export const FormProgressBarContext = createContext<FormProgressBarContextValue | null>(null);