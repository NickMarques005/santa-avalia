import { useContext } from "react";
import { EditTaskContext } from "./EditTaskContext";

export const useEditTask = () => {
  const context = useContext(EditTaskContext);
  if (!context) {
    throw new Error("useEditTask deve ser usado dentro de EditTaskProvider");
  }
  return context;
};
