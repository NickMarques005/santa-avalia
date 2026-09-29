import { useContext } from "react";
import { EditFormAssignmentContext } from "./EditFormAssignmentContext";

export const useEditFormAssignment = () => {
  const context = useContext(EditFormAssignmentContext);
  if (!context) {
    throw new Error("useEditFormAssignment deve ser usado dentro de EditFormAssignmentProvider");
  }
  return context;
};
