import React from "react";
import { BaseToastProps } from "./types";
import * as Styled from "./component.styled";
import { toast } from "react-hot-toast";
import { useProgressBarToast } from "./hooks/useProgressBarToast";

const BaseToast: React.FC<BaseToastProps> = ({
    toastId,
    visible,
    onDismiss,
    children,
    progressBarColor,
}) => {
    const { progress } = useProgressBarToast();

    return (
        <Styled.ToastContainer
            visible={visible}
            onClick={() => {
                toast.dismiss(toastId);
                onDismiss?.();
            }}
            role="alert"
            aria-live="assertive"
        >
            {children}
            <Styled.ProgressBar color={progressBarColor} width={progress} />
        </Styled.ToastContainer>
    );
};

export default BaseToast;