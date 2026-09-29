import { useContext } from "react";
import { EditEventFormDetailContext } from "./EditEventFormDetailContext";

export const useEditEventFormDetail = () => {
  const context = useContext(EditEventFormDetailContext);
  if (!context) {
    throw new Error(
      "useEditEventFormDetail deve ser usado dentro de EditEventFormDetailProvider",
    );
  }
  return context;
};
