import { useContext } from "react";
import { ChatInternalNavigationContext } from "./ChatInternalNavigationContext";

export const useChatInternalNavigation = () => {
  const context = useContext(ChatInternalNavigationContext);
  if (!context) {
    throw new Error("useChatInternalNavigation deve ser dentro de ChatInternalNavigationProvider");
  }
  return context;
};
