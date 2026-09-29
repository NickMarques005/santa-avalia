import { useContext } from "react";
import { EditEventLifecycleContext } from "./EditEventLifecycleContext";

export const useEditEventLifecycle = () => {
  const ctx = useContext(EditEventLifecycleContext);
  if (!ctx) {
    throw new Error(
      "useEditEventLifecycle precisa ser usado dentro de EditEventLifecycleProvider",
    );
  }
  return ctx;
};
