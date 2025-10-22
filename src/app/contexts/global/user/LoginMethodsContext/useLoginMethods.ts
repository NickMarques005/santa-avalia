import { useContext } from "react";
import { LoginMethodsContext } from "./LoginMethodsContext";

export function useLoginMethods() {
  const context = useContext(LoginMethodsContext);
  if (!context) {
    throw new Error("useLoginMethods precisa ser dentro de LoginMethodsProvider");
  }
  return context;
}