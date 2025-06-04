import { BaseIcon } from "@/shared-components/icon/BaseIcon";
import { BaseToast } from "../BaseToast";
import { SharedToastProps } from "../BaseToast/types";
import * as Styled from "./RequestSuccessToast.styled";

const RequestSuccessToast: React.FC<SharedToastProps> = ({ toastId, message, visible }) => {
    return (
        <BaseToast
            toastId={toastId}
            visible={visible}
            progressBarColor="linear-gradient(90deg, #c281d6, #d87291, transparent)"
        >
            <Styled.ToastContent>
                <Styled.IconContainer>
                    <BaseIcon name="FaCircleCheck" size={24} color="#f6cece" />
                </Styled.IconContainer>
                <Styled.TextContent>
                    <strong>Sucesso</strong>
                    <p>{message}</p>
                </Styled.TextContent>
            </Styled.ToastContent>
        </BaseToast>
    );
};

export default RequestSuccessToast;