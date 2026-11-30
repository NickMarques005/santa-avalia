import { useContext } from "react";
import { EditEventDisciplineDetailContext } from "./EditEventDisciplineDetailContext";

export const useEditEventDisciplineDetail = () => {
  const context = useContext(EditEventDisciplineDetailContext);
  if (!context) {
    throw new Error(
      "useEditEventDisciplineDetail deve ser usado dentro de EditEventDisciplineDetailProvider",
    );
  }
  return context;
};
