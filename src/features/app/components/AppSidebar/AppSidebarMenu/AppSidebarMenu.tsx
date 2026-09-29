import React from "react";
import { Menu, MenuItem } from "react-pro-sidebar";
import clsx from "clsx";
import styles from "./AppSidebarMenu.module.scss";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import { useIsOnLiveEventRoute } from "@/shared/hooks/navigation/useIsOnLiveEventRoute";
import { AppSidebarMenuProps } from "./types";
import SidebarIconWrapper from "@/shared/components/navigation/sidebar/sub-components/SidebarIconWrapper";


const AppSidebarMenu: React.FC<AppSidebarMenuProps> = ({ menuItems = [], appLocation, userRole }) => {
  const { navigateTo } = useNavigationHelper();
  const isOnLiveEventRoute = useIsOnLiveEventRoute();

  const currentPath = decodeURIComponent(appLocation.pathname).replace(/\/$/, "");

  return (
    <Menu>
      {menuItems.map((item, index) => {
        if(userRole && item.allowedRoles && !item.allowedRoles.includes(userRole)) {
          return null;
        }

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
                  size={22}
                  color="rgba(250, 250, 250, 0.6)"
                  activeColor="#fff"
                  variant={isActive && isOnLiveEventRoute ? "live" : "default"}
                />
              ) : undefined
            }

            onClick={() => {
              if (item.path) navigateTo(item.path);
            }}
            className={clsx(styles.menuItemCustom)}
          >
            <div style={{ display: "flex", alignItems: "center", width: "100%" }}>
              <div className={clsx(styles.label, { [styles.active]: isActive })} aria-hidden>{item.label}</div>
            </div>
          </MenuItem>
        );
      })}
    </Menu>
  );
};

export default AppSidebarMenu;