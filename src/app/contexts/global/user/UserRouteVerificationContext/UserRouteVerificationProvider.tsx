import { useState, ReactNode } from "react";
import { UserRouteVerificationContext } from "./UserRouteVerificationContext";
import type { UserRouteVerificationVariant, UserRouteVerificationStatus } from "./types";

export const UserRouteVerificationProvider = ({ children }: { children: ReactNode }) => {
  const [variant, setVariant] = useState<UserRouteVerificationVariant>("default");
  const [status, setStatus] = useState<UserRouteVerificationStatus>("idle");
  const [message, setMessage] = useState("Carregando");

  const startVerification = (v: UserRouteVerificationVariant, msg?: string) => {
    setVariant(v);
    setMessage(msg ?? (v === "admin" ? "Validando acesso administrativo" : "Carregando"));
    setStatus("verifying");
  };

  const finishVerification = () => {
    setStatus("done");
  };

  return (
    <UserRouteVerificationContext.Provider
      value={{ variant, status, message, startVerification, finishVerification }}
    >
      {children}
    </UserRouteVerificationContext.Provider>
  );
};