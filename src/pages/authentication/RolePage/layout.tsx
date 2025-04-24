
import AuthenticationHeader from "@/shared-components/header/AuthenticationHeader";
import RoleCard from "./components/structure/RoleCard";
import GenericMessage from "@/shared-components/message/GenericMessage";
import "@styles/sections/auth-section.css";
import "./styles.css";
import { useUserRoleHandler } from "@/hooks/auth/useUserRoleHandler";

const RoleLayout = () => {

    const { handleSelectRole } = useUserRoleHandler();

    return (
        <div className={"auth-container custom-default-background"}>
            <AuthenticationHeader/>         {/* Header de Autenticação */}
            <div className={"auth-content-container"}>
                <RoleCard 
                    handleSelectRole={handleSelectRole}
                />                     {/* Card de Escolha de Papéis */}
                <GenericMessage
                    iconName={"FaTriangleExclamation"}
                    iconColor={"white"}
                    messageText={"Somente funcionários autorizados podem se cadastrar."}
                    messageContainerVariant={"custom-white"}
                />
            </div>
        </div>
    )
};

export default RoleLayout;