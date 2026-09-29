import { useContext } from "react";
import { EditEventCreateFormContext } from "./EditEventCreateFormContext";

export const useEditEventCreateForm = () => {
  const context = useContext(EditEventCreateFormContext);
  if (!context) {
    throw new Error(
      "useEditEventCreateForm deve ser usado dentro de EditEventCreateFormProvider",
    );
  }
  return context;
};
