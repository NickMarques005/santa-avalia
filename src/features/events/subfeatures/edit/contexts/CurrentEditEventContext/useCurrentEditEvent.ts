import { useContext } from "react";
import { CurrentEditEventContext } from "./CurrentEditEventContext";

export const useCurrentEditEvent = () => {
  const ctx = useContext(CurrentEditEventContext);
  if (!ctx) {
    throw new Error("useCurrentEditEvent precisa ser dentro de CurrentEditEventProvider");
  }
  return ctx;
};
