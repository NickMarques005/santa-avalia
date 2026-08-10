import React from "react";
import { Menu, MenuItem } from "react-pro-sidebar";
import clsx from "clsx";
import styles from "./AdminSidebarMenu.module.scss";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import SidebarIconWrapper from "@/shared/components/navigation/sidebar/sub-components/SidebarIconWrapper";
import { AdminSidebarMenuProps } from "./types";

const AdminSidebarMenu: React.FC<AdminSidebarMenuProps> = ({
  menuItems = [],
  adminLocation,
}) => {
  const { navigateTo } = useNavigationHelper();

  const currentPath = decodeURIComponent(adminLocation.pathname).replace(
    /\/$/,
    "",
  );

  return (
    <Menu>
      {menuItems.map((item, index) => {
        const itemPathNormalized = (item.path || "").replace(/\/$/, "");
        const isActive =
          itemPathNormalized !== "" &&
          (currentPath === itemPathNormalized ||
            currentPath.startsWith(itemPathNormalized + "/"));

        return (
          <MenuItem
            key={item.key || index}
            active={isActive}
            icon={
              item.icon ? (
                <SidebarIconWrapper
                  item={item}
                  isActive={isActive}
                  size={item.iconSize ?? 22}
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
            <div
              style={{ display: "flex", alignItems: "center", width: "100%" }}
            >
              <div
                className={clsx(styles.label, { [styles.active]: isActive })}
                aria-hidden
              >
                {item.label}
              </div>
            </div>
          </MenuItem>
        );
      })}
    </Menu>
  );
};

export default AdminSidebarMenu;
