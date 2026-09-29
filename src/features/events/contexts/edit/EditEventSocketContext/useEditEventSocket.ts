import { useContext } from "react";
import { EditEventSocketContext } from "./EditEventSocketContext";

export const useEditEventSocket = () => {
  const context = useContext(EditEventSocketContext);
  if (!context) {
    throw new Error("useEditEventSocket deve ser usado dentro de EditEventSocketProvider");
  }
  return context;
};
