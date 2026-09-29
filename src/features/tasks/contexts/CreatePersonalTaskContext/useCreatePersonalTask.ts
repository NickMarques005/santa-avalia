import { useContext } from "react";
import { CreatePersonalTaskContext } from "./CreatePersonalTaskContext";

export const useCreatePersonalTask = () => {
  const context = useContext(CreatePersonalTaskContext);
  if (!context) {
    throw new Error(
      "useCreatePersonalTask deve ser usado dentro de CreatePersonalTaskProvider",
    );
  }
  return context;
};
