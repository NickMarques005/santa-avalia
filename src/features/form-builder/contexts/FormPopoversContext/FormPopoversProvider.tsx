import React, { useMemo } from "react";
import { useToggleManager } from "@/shared/hooks/toggle/useToggleManager";
import { FormPopoversContext } from "./FormPopoversContext";

interface FormPopoversProviderProps {
  children: React.ReactNode;
}

export const FormPopoversProvider: React.FC<FormPopoversProviderProps> = ({ children }) => {
  const popovers = useToggleManager([
    "singleFormInfo",
    "eventFormInfo",
    "editFormBasicInfo",
  ]);

  const value = useMemo(
    () => ({
      singleFormPopover: popovers.singleFormInfo,
      eventFormPopover: popovers.eventFormInfo,
      editFormInfoPanel: popovers.editFormBasicInfo,
    }),
    [popovers.singleFormInfo, popovers.eventFormInfo, popovers.editFormBasicInfo]
  );

  return (
    <FormPopoversContext.Provider value={value}>
      {children}
    </FormPopoversContext.Provider>
  );
};

FormPopoversProvider.displayName = "FormPopoversProvider";