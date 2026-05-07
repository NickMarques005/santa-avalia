// src/resources/toast/chatToastService.ts
import ChatNotificationToast from "@/shared/components/feedback/toast/ChatNotificationToast";
import { toast } from "react-hot-toast";

export const chatToastService = {
    notify({ message, sender, timestamp }: { message: string; sender: string; timestamp: string | Date }) {
        toast.custom((t) => (
            <ChatNotificationToast
                visible={t.visible}
                message={message}
                sender={sender}
                timestamp={timestamp}
                onClick={() => toast.dismiss(t.id)}
            />
        ), {
            duration: 10000,
        });
    },
};
