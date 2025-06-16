import { useUserRoleHandler } from "@/shared/hooks/auth/useUserRoleHandler";
import styles from "./RoleLayout.module.scss";
import { AuthenticationHeader } from "@/shared/components/header/AuthenticationHeader";
import { RoleCard } from "../components/RoleCard";
import { BaseMessage } from "@/shared/components/message/BaseMessage";

const RoleLayout = () => {
    const { handleSelectRole } = useUserRoleHandler();

    return (
        <div className={styles.pageContainer}>
            <AuthenticationHeader />

            <div className={styles.contentContainer}>
                <RoleCard handleSelectRole={handleSelectRole} />
                <BaseMessage
                    iconName="FaTriangleExclamation"
                    iconColor="white"
                    messageText="Somente funcionários autorizados podem se cadastrar."
                    variant="custom-white"
                />
            </div>
        </div>
    );
};

export default RoleLayout;
