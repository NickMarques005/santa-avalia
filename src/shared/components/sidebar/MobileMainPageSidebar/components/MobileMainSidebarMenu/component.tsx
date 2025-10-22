// src/shared/components/sidebar/MobileMainSidebarMenu.tsx
import React from "react";
import { Menu, MenuItem } from "react-pro-sidebar";
import styles from "./MobileMainSidebarMenu.module.scss";
import { SidebarMenuItem } from "@/shared/types/components/sidebar.types";
import { MobileMainSidebarMenuProps } from "./types";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import BaseIcon from "@/shared/components/icon/BaseIcon";

const renderItemIcon = (icon?: string) =>
  icon ? (
    <div className={styles.iconBox}>
      <BaseIcon name={icon} size={18} color="rgba(255,255,255,0.9)" />
    </div>
  ) : (
    <div className={styles.iconBox} />
  );

const MobileMainSidebarMenu: React.FC<MobileMainSidebarMenuProps> = ({ menuItems = [], userRole, onNavigate }) => {
  const { hardNavigateTo } = useNavigationHelper();

  const handleNavigate = (path?: string) => {
    if (!path) return;
    if (onNavigate) return onNavigate(path);
    hardNavigateTo(path);
  };

  if (!menuItems || menuItems.length === 0) return null;

  return (
    <Menu className={styles.mobileMenu} aria-label={"Menu principal (mobile)"}>
      {menuItems.map((section, sidx) => {
        // filtra por roles
        const visible = section.items.filter((it) =>
          it.allowedRoles && typeof userRole !== "undefined" ? it.allowedRoles.includes(userRole) : true
        );
        if (visible.length === 0) return null;

        return (
          <div key={sidx} className={styles.sectionWrapper}>
            {section.title && <div className={styles.sectionTitle}>{section.title}</div>}

            {visible.map((item: SidebarMenuItem, idx) => {
              const key = `${sidx}-${idx}`;

              // se existir path, usa handleNavigate para unificar comportamento
              const onClick = () => {
                if (item.path) {
                  handleNavigate(item.path);
                  return;
                }
              };

              return (
                <MenuItem
                  key={key}
                  className={styles.menuItem}
                  icon={renderItemIcon(item.icon)}
                  onClick={onClick}
                  aria-label={item.label}
                >
                  <div className={styles.itemLabel}>{item.label}</div>
                </MenuItem>
              );
            })}
          </div>
        );
      })}
    </Menu>
  );
};

export default MobileMainSidebarMenu;
