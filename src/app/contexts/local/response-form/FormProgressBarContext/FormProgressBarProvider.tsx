import React from "react";
import { FormProgressBarContextValue, FormProgressBarProviderProps } from "./types";
import { FormProgressBarContext } from "./FormProgressBarContext";

export const FormProgressBarProvider: React.FC<FormProgressBarProviderProps> = ({
  sections,
  isEnabled,
  children,
}) => {
  const value: FormProgressBarContextValue = {
    isEnabled,
    totalSections: sections.length,
  };

  return (
    <FormProgressBarContext.Provider value={value}>
      {children}
    </FormProgressBarContext.Provider>
  );
};

FormProgressBarProvider.displayName = "FormProgressBarProvider";