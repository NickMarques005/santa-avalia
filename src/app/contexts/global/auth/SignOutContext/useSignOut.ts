import { useContext } from "react";
import { SignOutContext } from "./SignOutContext";

export const useSignOut = () => {
  const ctx = useContext(SignOutContext);
  if (!ctx)
    throw new Error("useSignOut deve ser usado dentro de SignOutProvider");
  return ctx;
};
