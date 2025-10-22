import { useContext } from "react";
import { ChatMessageContext } from "./ChatMessageContext";

export const useChatMessage = () => {
  const context = useContext(ChatMessageContext);

  if (!context) {
    throw new Error("useChatMessage deve ser usado dentro do ChatMessageProvider");
  }

  return context;
};
