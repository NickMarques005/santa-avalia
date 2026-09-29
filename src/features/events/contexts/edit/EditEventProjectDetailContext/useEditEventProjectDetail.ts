import { useContext } from "react";
import { EditEventProjectDetailContext } from "./EditEventProjectDetailContext";

export const useEditEventProjectDetail = () => {
  const context = useContext(EditEventProjectDetailContext);
  if (!context) {
    throw new Error(
      "useEditEventProjectDetail deve ser usado dentro de EditEventProjectDetailProvider",
    );
  }
  return context;
};
