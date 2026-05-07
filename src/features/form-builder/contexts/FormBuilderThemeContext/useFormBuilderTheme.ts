import { useContext } from "react";
import { FormBuilderThemeContext } from "./FormBuilderThemeContext";

export const useFormBuilderTheme = () => {
  const context = useContext(FormBuilderThemeContext);

  if (context === undefined) {
    throw new Error(
      "useFormBuilderTheme precisa ser usado dentro de FormBuilderThemeProvider"
    );
  }

  return context;
};