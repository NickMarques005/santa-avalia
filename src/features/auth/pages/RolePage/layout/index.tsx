
import { useUserRoleHandler } from "@/shared/hooks/auth/useUserRoleHandler";
import * as Styled from "./layout.styled";
import { AuthenticationHeader } from "@/shared/components/header/AuthenticationHeader";
import { RoleCard } from "../components/RoleCard";
import { BaseMessage } from "@/shared/components/message/BaseMessage";

const RoleLayout = () => {
    const { handleSelectRole } = useUserRoleHandler();

    return (
        <Styled.PageContainer>
            <AuthenticationHeader/>

            <Styled.ContentContainer>
                <RoleCard handleSelectRole={handleSelectRole} />
                <BaseMessage
                    iconName="FaTriangleExclamation"
                    iconColor="white"
                    messageText="Somente funcionários autorizados podem se cadastrar."
                    variant="custom-white"
                />
            </Styled.ContentContainer>
        </Styled.PageContainer>
    );
};

export default RoleLayout;
