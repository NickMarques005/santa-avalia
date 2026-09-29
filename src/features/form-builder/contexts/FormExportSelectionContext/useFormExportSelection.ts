import { useContext } from "react";
import { FormExportSelectionContext } from "./FormExportSelectionContext";

export const useFormExportSelection = () => {
  const context = useContext(FormExportSelectionContext);

  if (!context) {
    throw new Error(
      "useFormExportSelection must be used within FormExportSelectionProvider"
    );
  }

  return context;
};
