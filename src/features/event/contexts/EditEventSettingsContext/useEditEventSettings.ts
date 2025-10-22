import { useContext } from "react";
import { EditEventSettingsContext } from "./EditEventSettingsContext";

export const useEditEventSettings = () => {
  const context = useContext(EditEventSettingsContext);
  if (!context) {
    throw new Error("useEditEventSettings deve ser usado dentro de EditEventSettingsProvider");
  }
  return context;
};