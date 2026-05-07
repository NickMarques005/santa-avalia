import { useContext } from "react";
import { CurrentEventContext } from "./CurrentEventContext";

export const useCurrentEvent = () => {
  const ctx = useContext(CurrentEventContext);
  if (!ctx) {
    throw new Error("useCurrentEvent precisa ser dentro de CurrentEventProvider");
  }
  return ctx;
};