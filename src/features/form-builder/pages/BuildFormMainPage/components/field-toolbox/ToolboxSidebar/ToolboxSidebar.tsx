import React from "react";
import { Sidebar } from "react-pro-sidebar";
import { motion, Variants } from "framer-motion";
import ToolboxSidebarHeader from "./components/ToolboxSidebarHeader";
import ToolboxSidebarMenu from "./components/ToolboxSidebarMenu";
import { useToolboxSidebarBehavior } from "./hooks/useToolboxSidebarBehavior";
import styles from "./ToolboxSidebar.module.scss";
import { ToolboxSidebarProps } from "./types";

const sidebarVariants: Variants = {
    hidden: {
        x: "-100%",
        opacity: 0,
        transition: {
            duration: 0.3,
            ease: [0.4, 0, 0.2, 1],
        },
    },
    visible: {
        x: 0,
        opacity: 1,
        transition: {
            duration: 0.4,
            ease: [0.4, 0, 0.2, 1],
        },
    },
};

const ToolboxSidebar: React.FC<ToolboxSidebarProps> = ({
    collapsed,
    onToggleCollapse,
    onClose,
}) => {
    const {
        sidebarRef,
        showSidebarControls,
        handleMouseEnterSidebar,
        handleMouseLeaveSidebar,
        handleFocusWithin,
        handleBlurWithin,
    } = useToolboxSidebarBehavior();

    return (
        <motion.div
            ref={sidebarRef}
            className={styles.sidebarWrapper}
            variants={sidebarVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            onMouseEnter={handleMouseEnterSidebar}
            onMouseLeave={handleMouseLeaveSidebar}
            onFocus={handleFocusWithin}
            onBlur={handleBlurWithin}
        >
            <Sidebar
                collapsed={collapsed}
                collapsedWidth="80px"
                width={"300px"}
                backgroundColor="transparent"
                className={`${styles.toolboxSidebar} ${collapsed ? styles.collapsed : ""}`}
            >
                <ToolboxSidebarHeader
                    collapsed={collapsed}
                    onToggleCollapse={onToggleCollapse}
                    onClose={onClose}
                    showControls={showSidebarControls}
                />

                <ToolboxSidebarMenu collapsed={collapsed} />
            </Sidebar>
        </motion.div>
    );
};

export default ToolboxSidebar;