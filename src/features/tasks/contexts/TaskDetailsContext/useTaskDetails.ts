import { useContext } from "react";
import { TaskDetailsContext } from "./TaskDetailsContext";

export const useTaskDetails = () => {
  const context = useContext(TaskDetailsContext);
  if (!context) {
    throw new Error("useTaskDetails deve ser usado dentro de TaskDetailsProvider");
  }
  return context;
};
