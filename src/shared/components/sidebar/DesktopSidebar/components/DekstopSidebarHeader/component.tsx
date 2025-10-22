import React from "react";
import clsx from "clsx";
import { AnimatePresence, Variants } from "framer-motion";
import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";
import WrapperLogoApp from "@/shared/components/logo/WrapperLogoApp";
import { DesktopSidebarHeaderProps } from "./types";
import styles from "./DesktopSidebarHeader.module.scss";
import SidebarToggle from "../../../sub-components/SidebarToggle";
import SidebarToggleList from "../../../sub-components/SidebarToggleList";

const toggleVariants: Variants = {
    hidden: { opacity: 0, x: 8, transition: { duration: 0.18 } },
    visible: { opacity: 1, x: 0, transition: { duration: 0.22 } },
};

const DesktopSidebarHeader: React.FC<DesktopSidebarHeaderProps & { showControls?: boolean }> = ({
    collapsed,
    handleToggleSidebarCollapse,
    showControls = false,
}) => {
    const { navigateToMainRoot } = useMainNavigation();

    return (
        <div className={styles.sidebarHeader}>
            <AnimatePresence>
                {showControls && (
                    <SidebarToggleList
                        key="sidebar-toggle-list"
                        initial="hidden"
                        animate="visible"
                        exit="hidden"
                        variants={toggleVariants}
                        collapsed={!!collapsed}
                        className={clsx(collapsed && styles.collapsed)}
                        style={{ pointerEvents: showControls ? "auto" : "none" }}
                        role="toolbar"
                        aria-label="Controles do sidebar"
                    >
                        <SidebarToggle
                            onClick={handleToggleSidebarCollapse}
                            ariaLabel={collapsed ? "Expandir painel" : "Recolher painel"}
                            ariaPressed={!!collapsed}
                            title={collapsed ? "Expandir painel" : "Recolher painel"}
                            iconName={collapsed ? "TbMenu" : "TbChevronLeft"}
                            outlined
                        />
                    </SidebarToggleList>
                )}
            </AnimatePresence>

            <div className={styles.logoContainer}>
                {/* Logo (conteúdo do header) */}
                <WrapperLogoApp
                    showLabel={!collapsed}
                    size={"3rem"}
                    isLink={true}
                    navigateTo={() => navigateToMainRoot()}
                />
            </div>

        </div>
    );
};

export default DesktopSidebarHeader;