import RequestErrorToast from "@/shared/components/feedback/toast/RequestErrorToast";
import RequestSuccessToast from "@/shared/components/feedback/toast/RequestSuccessToast/RequestSuccessToast";
import { toast } from "react-hot-toast";

export const requestToastService = {
    success(message: string, title?: string) {
        toast.custom((t) =>
            <RequestSuccessToast
                toastId={t.id}
                message={message}
                visible={t.visible}
                title={title}
                />, {
            duration: 11500,
        });
    },
    error(message: string) {
        toast.custom((t) =>
            <RequestErrorToast
                toastId={t.id}
                message={message} 
                visible={t.visible}
                />, {
            duration: 11500,
        });
    }
};