import { useContext } from "react";
import { AssignToSessionPanelContext } from "./AssignToSessionPanelContext";

export const useAssignToSessionPanel = () => {
  const context = useContext(AssignToSessionPanelContext);
  if (!context) {
    throw new Error(
      "useAssignToSessionPanel deve ser usado dentro de AssignToSessionPanelProvider",
    );
  }
  return context;
};
