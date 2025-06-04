import { BaseIcon } from "@/shared-components/icon/BaseIcon";
import { BaseToast } from "../BaseToast";
import { SharedToastProps } from "../BaseToast/types";
import * as Styled from "./RequestErrorToast.styled";

const RequestErrorToast: React.FC<SharedToastProps> = ({ toastId, message, visible }) => {
    return (
        <BaseToast
            toastId={toastId}
            visible={visible}
            progressBarColor="linear-gradient(90deg, rgb(210, 49, 49), rgb(122, 62, 62))"
        >
            <Styled.ToastContent>
                <Styled.IconContainer>
                    <BaseIcon name="FaCircleXmark" size={24} color="#f6cece" />
                </Styled.IconContainer>
                <Styled.TextContent>
                    <strong>Erro</strong>
                    <p>{message}</p>
                </Styled.TextContent>
            </Styled.ToastContent>
        </BaseToast>
    );
};

export default RequestErrorToast;