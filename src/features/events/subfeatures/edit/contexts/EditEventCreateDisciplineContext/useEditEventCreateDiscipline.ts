import { useContext } from "react";
import { EditEventCreateDisciplineContext } from "./EditEventCreateDisciplineContext";

export const useEditEventCreateDiscipline = () => {
  const context = useContext(EditEventCreateDisciplineContext);
  if (!context) {
    throw new Error(
      "useEditEventCreateDiscipline deve ser usado dentro de EditEventCreateDisciplineProvider",
    );
  }
  return context;
};
