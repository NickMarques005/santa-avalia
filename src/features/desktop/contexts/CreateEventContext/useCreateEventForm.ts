import { useContext } from "react";
import { CreateEventFormContext } from "./CreateEventFormContext";

export const useCreateEventForm = () => {
  const context = useContext(CreateEventFormContext);
  if (!context) throw new Error("useCreateEventForm precisa ser dentro de CreateEventFormProvider");
  return context;
};