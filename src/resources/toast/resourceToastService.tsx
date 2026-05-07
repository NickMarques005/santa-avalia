import ResourceToast from "@/shared/components/feedback/toast/ResourceToast";
import { ServiceToastArgs } from "@/shared/types/toast/toast.types";
import { toast } from "react-hot-toast";

export const resourceToastService = {
    success({title, message}: ServiceToastArgs) {
        toast.custom((t) => (
            <ResourceToast toastId={t.id} title={title} message={message} visible={t.visible} variant="success" />
        ), {
            duration: 101500,
        });
    },

    info({title, message}: ServiceToastArgs) {
        toast.custom((t) => (
            <ResourceToast toastId={t.id} title={title} message={message} visible={t.visible} variant="info" />
        ), {
            duration: 11500,
        });
    },

    error({title, message}: ServiceToastArgs) {
        toast.custom((t) => (
            <ResourceToast toastId={t.id} title={title} message={message} visible={t.visible} variant="error" />
        ), {
            duration: 11500,
        });
    },
};