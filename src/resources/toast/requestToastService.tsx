import { toast } from "react-hot-toast";
import RequestSuccessToast from "@/shared-components/toast/RequestSuccessToast";
import RequestErrorToast from "@/shared-components/toast/RequestErrorToast";

export const requestToastService = {
    success(message: string) {
        toast.custom((t) =>
            <RequestSuccessToast
                toastId={t.id}
                message={message} 
                visible={t.visible}
                />, {
            duration: 10000,
        });
    },
    error(message: string) {
        toast.custom((t) =>
            <RequestErrorToast
                toastId={t.id}
                message={message} 
                visible={t.visible}
                />, {
            duration: 10000,
        });
    }
};