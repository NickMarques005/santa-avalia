import { useContext } from "react";
import { EditEventPublicationContext } from "./EditEventPublicationContext";

export const useEditEventPublication = () => {
  const ctx = useContext(EditEventPublicationContext);
  if (!ctx) {
    throw new Error(
      "useEditEventPublication precisa ser usado dentro de EditEventPublicationProvider",
    );
  }
  return ctx;
};
