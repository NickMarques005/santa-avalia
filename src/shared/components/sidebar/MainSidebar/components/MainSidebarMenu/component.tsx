import React from "react";
import { Menu, MenuItem } from "react-pro-sidebar";
import styles from "./MainSidebarMenu.module.scss";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import { SidebarMenuItem } from "@/shared/types/components/sidebar.types";
import { MainSidebarMenuProps } from "./types";

const renderItemIcon = (icon?: string) => (
  icon ? <div className={styles.iconBox}><BaseIcon name={icon} size={18} color="#666" /></div> : <div className={styles.iconBox} />
);

const MainSidebarMenu: React.FC<MainSidebarMenuProps> = ({ menuItems = [], userRole, onNavigate }) => {
  const { navigateTo } = useNavigationHelper();

  const handleNavigate = (path?: string) => {
    if (!path) return;
    if (onNavigate) return onNavigate(path);
    navigateTo(path);
  };

  return (
    <Menu>
      {menuItems.map((section, sidx) => {
        if (!userRole) return null;
        const visible = section.items.filter((it) => it.allowedRoles ? it.allowedRoles.includes(userRole) : true);
        if (visible.length === 0) return null;

        return (
          <div key={sidx} className={styles.sectionWrapper}>
            {section.title && <div className={styles.sectionTitle}>{section.title}</div>}
            {visible.map((item: SidebarMenuItem, idx) => (
              <MenuItem
                key={`${sidx}-${idx}`}
                className={styles.menuItem}
                icon={renderItemIcon(item.icon)}
                onClick={() => handleNavigate(item.path)}
              >
                <div className={styles.itemLabel}>{item.label}</div>
              </MenuItem>
            ))}
          </div>
        );
      })}
    </Menu>
  );
};

export default MainSidebarMenu;