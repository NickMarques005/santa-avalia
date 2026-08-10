import React from "react";
import { Menu, MenuItem } from "react-pro-sidebar";
import clsx from "clsx";
import styles from "./MobileAdminSidebarMenu.module.scss";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import { MobileAdminSidebarMenuProps } from "./types";
import SidebarIconWrapper from "@/shared/components/navigation/sidebar/sub-components/SidebarIconWrapper";

const MobileAdminSidebarMenu: React.FC<MobileAdminSidebarMenuProps> = ({
    menuItems = [],
    adminLocation,
    userRole
}) => {
    const { navigateTo } = useNavigationHelper();

    const currentPath = decodeURIComponent(adminLocation.pathname).replace(/\/$/, "");

    // Filtrar items permitidos por role
    const visibleItems = menuItems.filter((item) => {
        if (!item.allowedRoles) return true;
        if (!userRole) return false;
        return item.allowedRoles.includes(userRole);
    });

    return (
        <Menu style={{ paddingInline: 10 }}>
            {visibleItems.map((item, index) => {
                const itemPathNormalized = (item.path || "").replace(/\/$/, "");
                const isActive =
                    itemPathNormalized !== "" &&
                    (currentPath === itemPathNormalized || currentPath.startsWith(itemPathNormalized + "/"));

                return (
                    <MenuItem
                        key={item.key || index}
                        active={isActive}
                        icon={
                            item.icon ? (
                                <SidebarIconWrapper
                                    item={item}
                                    isActive={isActive}
                                    size={20}
                                    color="rgba(250, 250, 250, 0.6)"
                                    activeColor="#fff"
                                />
                            ) : undefined
                        }
                        onClick={() => {
                            if (item.path) navigateTo(item.path);
                        }}
                        className={clsx(styles.menuItemCustom)}
                    >
                        <div className={styles.menuItemContent}>
                            <span className={clsx(styles.label, { [styles.active]: isActive })}>
                                {item.label}
                            </span>
                        </div>
                    </MenuItem>
                );
            })}
        </Menu>
    );
};

export default MobileAdminSidebarMenu;