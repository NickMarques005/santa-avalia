import { useContext } from "react";
import { EditEventInfoContext } from "./EditEventInfoContext";

export const useEditEventInfo = () => {
  const context = useContext(EditEventInfoContext);
  if (!context) {
    throw new Error("useEditEventInfo deve ser usado dentro de EditEventInfoProvider");
  }
  return context;
};
