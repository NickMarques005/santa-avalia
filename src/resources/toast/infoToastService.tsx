import InfoToast from "@/shared/components/feedback/toast/InfoToast";
import { toast } from "react-hot-toast";

export interface InfoToastOptions {
    maxWidth?: string | number;
}

export const infoToastService = {
    show(message: string, options?: InfoToastOptions) {
        toast.custom((t) =>
            <InfoToast
                toastId={t.id}
                message={message}
                visible={t.visible}
                maxWidth={options?.maxWidth}
                />, {
            duration: 11500,
        });
    }
};
