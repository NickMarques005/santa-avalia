import { useContext } from "react";
import { CreateEventTaskContext } from "./CreateEventTaskContext";

export const useCreateEventTask = () => {
  const context = useContext(CreateEventTaskContext);
  if (!context) {
    throw new Error("useCreateEventTask deve ser usado dentro de CreateEventTaskProvider");
  }
  return context;
};
