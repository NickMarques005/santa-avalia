import { notificationToastService } from "@/resources/toast/notificationToastService";


export const useNotificationToast = () => {
    const notify = (message: string) => notificationToastService.notify(message);

    return { notify };
};