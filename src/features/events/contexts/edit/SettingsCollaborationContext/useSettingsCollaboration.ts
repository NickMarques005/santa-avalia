import { useContext } from "react";
import { SettingsCollaborationContext } from "./SettingsCollaborationContext";

export const useSettingsCollaboration = () => {
  const context = useContext(SettingsCollaborationContext);
  if (!context) {
    throw new Error(
      "useSettingsCollaboration deve ser usado dentro de SettingsCollaborationProvider",
    );
  }
  return context;
};
