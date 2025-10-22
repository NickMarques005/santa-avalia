import { useUserRoleHandler } from "@/shared/hooks/auth/useUserRoleHandler";
import styles from "./RoleLayout.module.scss";
import AuthenticationHeader from "@/shared/components/header/AuthenticationHeader";
import RoleCard from "../components/RoleCard";
import BaseMessage from "@/shared/components/message/BaseMessage";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
const RoleLayout = () => {
    const { handleSelectRole } = useUserRoleHandler();
    const { isMobile } = useResponsive();

    return (
        <div className={styles.pageContainer}>
            <AuthenticationHeader showLabel={!isMobile}/>

            <div className={styles.contentContainer}>
                <RoleCard handleSelectRole={handleSelectRole} />
                <BaseMessage
                    iconName="FaTriangleExclamation"
                    iconColor="white"
                    messageText="Somente funcionários autorizados podem se cadastrar."
                    variant="custom-white"
                    iconSize={ isMobile ? 28 : 24 }
                />
            </div>
        </div>
    );
};

export default RoleLayout;
