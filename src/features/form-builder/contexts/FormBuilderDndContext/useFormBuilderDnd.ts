import { useContext } from "react";
import { FormBuilderDndContext } from "./FormBuilderDndContext";
import { FormBuilderDndContextValue } from "./types";

export const useFormBuilderDnd = (): FormBuilderDndContextValue => {
  const ctx = useContext(FormBuilderDndContext);
  if (!ctx) {
    throw new Error("useFormBuilderDnd must be used within a FormBuilderDndProvider");
  }
  return ctx;
};