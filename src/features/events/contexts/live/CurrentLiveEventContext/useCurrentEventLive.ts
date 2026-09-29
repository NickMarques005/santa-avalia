import { useContext } from "react";
import { CurrentEventLiveContext } from "./CurrentEventLiveContext";

export const useCurrentEventLive = () => {
  const ctx = useContext(CurrentEventLiveContext);
  if (!ctx) throw new Error("useCurrentEventLive precisa ser usado dentro de CurrentEventLiveProvider");
  return ctx;
};
