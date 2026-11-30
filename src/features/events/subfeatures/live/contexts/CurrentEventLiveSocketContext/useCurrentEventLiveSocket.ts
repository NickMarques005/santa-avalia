import { useContext } from "react";
import { CurrentEventLiveSocketContext } from "./CurrentEventLiveSocketContext";

export const useCurrentEventLiveSocket = () => {
  const ctx = useContext(CurrentEventLiveSocketContext);
  if (!ctx) throw new Error("useCurrentEventLiveSocket precisa ser usado dentro de CurrentEventLiveSocketProvider");
  return ctx;
};
