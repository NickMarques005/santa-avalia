import { useContext } from "react";
import { SessionTransferContext } from "./SessionTransferContext";

export const useSessionTransfer = () => {
  const context = useContext(SessionTransferContext);
  if (!context) {
    throw new Error("useSessionTransfer deve ser usado dentro de SessionTransferProvider");
  }
  return context;
};
