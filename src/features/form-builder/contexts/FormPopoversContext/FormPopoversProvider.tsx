import React, { useMemo } from "react";
import { useToggleManager } from "@/shared/hooks/toggle/useToggleManager";
import { FormPopoversContext } from "./FormPopoversContext";

interface FormPopoversProviderProps {
  children: React.ReactNode;
}

export const FormPopoversProvider: React.FC<FormPopoversProviderProps> = ({ children }) => {
  const popovers = useToggleManager(["singleFormInfo", "eventFormInfo"]);

  const value = useMemo(
    () => ({
      singleFormPopover: popovers.singleFormInfo,
      eventFormPopover: popovers.eventFormInfo,
    }),
    [popovers.singleFormInfo, popovers.eventFormInfo]
  );

  return (
    <FormPopoversContext.Provider value={value}>
      {children}
    </FormPopoversContext.Provider>
  );
};

FormPopoversProvider.displayName = "FormPopoversProvider";