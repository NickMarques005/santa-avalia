import { createContext } from "react";
import { FormBuilderThemeContextValue } from "./types";

export const FormBuilderThemeContext = createContext<FormBuilderThemeContextValue | undefined>(
  undefined
);

FormBuilderThemeContext.displayName = "FormBuilderThemeContext";