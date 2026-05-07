import React from "react";
import { Sidebar } from "react-pro-sidebar";
import styles from "./MobileUserSidebar.module.scss";
import { MobileUserSidebarProps } from "./types";
import AnimatedSidebarWrapper from "../sub-components/AnimatedSidebarWrapper";
import { userMainSidebarOptions } from "@/shared/constants/options/sidebar/UserMainSidebar.options";
import MobileUserHeader from "./components/MobileUserSidebarHeader";
import MobileUserMenu from "./components/MobileUserSidebarMenu/MobileUserSidebarMenu";
import BaseDivider from "../../../primitives/divider/BaseDivider";
import { useSignOut } from "@/shared/hooks/auth/useSignOutHandler";
import { useUser } from "@/app/contexts/global/user/UserContext";
import { useUserOptionHandler } from "@/shared/hooks/options/useUserOptionHandler";
import { useOverlayWidth } from "@/shared/hooks/ui/useOverlayWidth";

const MobileUserSidebar: React.FC<MobileUserSidebarProps> = ({
    isOpen,
    onClose,
    userName,
    username,
    accountImageUri,
    menuItems = userMainSidebarOptions,
    width = 280,
    closeOnEsc = true,
    userRole,
    variant = "dark",
    onChatToggle,
    isChatOpen,
    onNotificationsToggle,
    isNotificationsOpen,
}) => {

    // Calcula o width responsivo automaticamente
    const { width: responsiveWidth, isFallback } = useOverlayWidth({
        defaultWidth: width,
        fallbackScreenWidth: "100%",
        minScreenMargin: 16,
    });

    const { handleLogout } = useSignOut();
    const { user } = useUser();

    const { handleOptionClick } = useUserOptionHandler({
        logout: handleLogout,
        onUserModalClose: onClose,
        user
    });

    return (
        <AnimatedSidebarWrapper
            isOpen={!!isOpen}
            onClose={onClose}
            position="right"
            animationType="slide-fade-right"
            width={responsiveWidth}
            closeOnEscape={!!closeOnEsc}
            lockScroll={true}
            ariaLabel="Menu do usuário"
            slideDistance={320}
            showOverlay={true}
            closeOnOverlayClick={true}
        >
            <Sidebar
                backgroundColor="transparent"
                width={responsiveWidth}
                className={`${styles.sidebarInner} ${styles[variant]}`}
                collapsed={false}
                data-fallback={isFallback}
            >
                <div className={`${styles.headerSection} ${styles[variant]}`}>
                    <MobileUserHeader
                        onClose={onClose}
                        userName={userName}
                        username={username}
                        accountImageUri={accountImageUri}
                        variant={variant}
                        onChatToggle={onChatToggle}
                        isChatOpen={isChatOpen}
                        onNotificationsToggle={onNotificationsToggle}
                        isNotificationsOpen={isNotificationsOpen}
                    />
                </div>

                <BaseDivider color={"rgba(136, 136, 136, 0.6)"} />

                <div className={styles.body}>
                    <div className={`${styles.menuSection} ${styles[variant]}`}>
                        <MobileUserMenu
                            menuItems={menuItems}
                            userRole={userRole}
                            variant={variant}
                            onItemClick={handleOptionClick}
                        />
                    </div>
                </div>
            </Sidebar>
        </AnimatedSidebarWrapper>
    );
};

export default MobileUserSidebar;