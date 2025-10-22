import { useContext } from "react";
import { UserSessionContext } from "./UserSessionContext";

export const useUserSession = () => {
  const context = useContext(UserSessionContext);
  if (!context) throw new Error("useUserSession deve ser usado dentro de UserSessionProvider");
  return context;
};