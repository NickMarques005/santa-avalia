import { useContext } from "react";
import { AuthSessionContext } from "./AuthSessionContext";

export const useAuthSession = () => {
  const context = useContext(AuthSessionContext);
  if (!context) throw new Error("useAuthSession deve ser dentro de AuthSessionProvider");
  return context;
};
