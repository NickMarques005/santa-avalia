import { useContext } from "react";
import { EditEventSessionSettingsContext } from "./EditEventSessionSettingsContext";

export const useEditEventSessionSettings = () => {
  const context = useContext(EditEventSessionSettingsContext);
  if (!context) {
    throw new Error(
      "useEditEventSessionSettings deve ser usado dentro de EditEventSessionSettingsProvider",
    );
  }
  return context;
};
