import { useContext } from "react";
import { EventGroupChatContext } from "./EventGroupChatContext";

export const useEventGroupChat = () => {
  const context = useContext(EventGroupChatContext);

  if (!context) {
    throw new Error("useEventGroupChat deve ser usado dentro de EventGroupChatProvider");
  }

  return context;
};