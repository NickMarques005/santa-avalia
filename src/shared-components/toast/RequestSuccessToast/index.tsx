import { useEffect, useState } from "react";
import { toast } from "react-hot-toast";
import "../toastStyles.css";
import { BaseIcon } from "@/shared-components/icon/BaseIcon";

interface RequestSuccessToastProps {
    toastId: string;
    message: string;
    visible: boolean;
}

const RequestSuccessToast = ({ toastId, message, visible }: RequestSuccessToastProps) => {
    const [progress, setProgress] = useState(100);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress((prev) => prev - 1);
        }, 100);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className={`toast-container success-toast ${!visible ? 'toast-exit' : ''}`} onClick={() => toast.dismiss(toastId)}>
            <div className={"toast-content"}>
                <div className="toast-icon">
                    <BaseIcon name="FaCircleCheck" size={24} color="#f6cece" />
                </div>
                <div className={"toast-success-content"}>
                    <strong>{"Sucesso"}</strong>
                    <p>{message}</p>
                </div>
            </div>
            <div className="toast-progress-bar" style={{ width: `${progress}%` }} />
        </div>
    );
};

export default RequestSuccessToast;