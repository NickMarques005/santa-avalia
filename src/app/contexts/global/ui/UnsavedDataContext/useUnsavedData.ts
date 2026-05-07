import { useContext } from "react";
import { UnsavedDataContext } from "./UnsavedDataContext";

export const useUnsavedData = () => {
  const context = useContext(UnsavedDataContext);

  if (!context) {
    throw new Error("useUnsavedDataContext deve ser usado dentro de UnsavedDataProvider");
  }

  return context;
};