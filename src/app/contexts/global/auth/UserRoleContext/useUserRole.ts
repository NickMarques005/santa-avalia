import { useContext } from "react";
import { UserRoleContext } from "./UserRoleContext";

export const useUserRole = () => {
  const context = useContext(UserRoleContext);
  if (!context) {
    throw new Error("useUserRole precisa ser usado dentro de <UserRoleProvider>");
  }
  return context;
};