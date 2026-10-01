import { useContext } from "react";
import { LiveLifecycleContext } from "./LiveLifecycleContext";

export const useLiveLifecycle = () => {
  const ctx = useContext(LiveLifecycleContext);
  if (!ctx) throw new Error("useLiveLifecycle precisa ser usado dentro de LiveLifecycleProvider");
  return ctx;
};
