import { useContext } from "react";
import { EditEventCreateProjectContext } from "./EditEventCreateProjectContext";

export const useEditEventCreateProject = () => {
  const context = useContext(EditEventCreateProjectContext);
  if (!context) {
    throw new Error(
      "useEditEventCreateProject deve ser usado dentro de EditEventCreateProjectProvider",
    );
  }
  return context;
};
