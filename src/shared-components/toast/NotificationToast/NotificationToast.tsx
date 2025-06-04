import { BaseIcon } from "@/shared-components/icon/BaseIcon";
import { BaseToast } from "../BaseToast";
import * as Styled from "./NotificationToast.styled";
import { SharedToastProps } from "../BaseToast/types";

const NotificationToast: React.FC<SharedToastProps> = ({ toastId, message, visible }) => {
    return (
        <BaseToast
            toastId={toastId}
            visible={visible}
            progressBarColor="linear-gradient(90deg, #a54246, #203980)"
        >
            <Styled.ToastContent>
                <Styled.IconContainer>
                    <BaseIcon name="FaBell" size={22} color="#fff" />
                </Styled.IconContainer>
                <Styled.TextContent>
                    <strong>Notificação</strong>
                    <p>{message}</p>
                </Styled.TextContent>
            </Styled.ToastContent>
        </BaseToast>
    );
};

export default NotificationToast;