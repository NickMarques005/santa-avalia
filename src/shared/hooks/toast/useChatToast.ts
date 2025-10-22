// src/shared/hooks/toast/useChatToast.ts
import { chatToastService } from "@/resources/toast/chatToastService";

export const useChatToast = () => {
  const chatNotify = (message: string, sender: string, timestamp: string | Date) =>
    chatToastService.notify({ message, sender, timestamp });

  return { chatNotify };
};
