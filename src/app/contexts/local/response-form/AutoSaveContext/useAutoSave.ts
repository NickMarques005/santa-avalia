import { useContext } from "react";
import { AutoSaveContext } from "./AutoSaveContext";

export const useAutoSave = () => {
  const context = useContext(AutoSaveContext);

  if (!context) {
    throw new Error(
      "useAutoSave deve ser usado dentro de AutoSaveProvider"
    );
  }

  return context;
};