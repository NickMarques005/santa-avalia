import { useContext } from "react";
import { FormBuilderYjsContext } from "./FormBuilderYjsContext";

export const useFormBuilderYjs = () => {
  const context = useContext(FormBuilderYjsContext);
  if (!context) {
    throw new Error("useFormBuilderYjs deve ser usado dentro de FormBuilderYjsProvider");
  }
  return context;
};
