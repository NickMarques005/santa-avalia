import { useContext } from "react";
import { UserRouteVerificationContext } from "./UserRouteVerificationContext";

export const useUserRouteVerification = () => {
  const context = useContext(UserRouteVerificationContext);
  if (!context) throw new Error("useUserRouteVerification deve ser dentro de UserRouteVerificationProvider");
  return context;
};