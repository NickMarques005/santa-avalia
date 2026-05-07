
import NotificationToast from "@/shared/components/feedback/toast/NotificationToast";
import { toast } from "react-hot-toast";

export const notificationToastService = {
    notify(message: string) {
        toast.custom((t) =>
            <NotificationToast
                toastId={t.id}
                message={message}
                visible={t.visible}
            />, {
            duration: 10000,
        });
    }
};