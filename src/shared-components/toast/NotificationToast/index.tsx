import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import "../toastStyles.css";
import { BaseIcon } from "@/shared-components/icon/BaseIcon";

interface NotificationToastProps {
    toastId: string;
    message: string;
    visible: boolean;
}

const NotificationToast = ({ toastId, message, visible }: NotificationToastProps) => {
    const [progress, setProgress] = useState(100);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress((prev) => prev - 1);
        }, 100);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className={`toast-container notification-toast ${!visible ? 'toast-exit' : ''}`} onClick={() => toast.dismiss(toastId)}>
            <div className="toast-content">
                <div className="toast-icon">
                    <div className={"notification-icon-container"}>
                        <BaseIcon name="FaBell" size={22} color="#ffffff" />
                    </div>

                </div>
                <div className={"toast-notification-content"}>
                    <strong>{"Notificação"}</strong>
                    <p>{message}</p>
                </div>
            </div>
            <div className="toast-progress-bar notification-progress-bar" style={{ width: `${progress}%` }} />
        </div>
    );
};

export default NotificationToast;