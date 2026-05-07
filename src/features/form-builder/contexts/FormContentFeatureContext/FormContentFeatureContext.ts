import { createContext } from "react";
import { FormContentFeatureContextValue } from "./types";

export const FormContentFeatureContext = createContext<FormContentFeatureContextValue | undefined>(
  undefined
);