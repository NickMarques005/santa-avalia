import React from "react";
import { Menu, MenuItem } from "react-pro-sidebar";
import { useLocation, useNavigate } from "react-router-dom";
import styles from "./MobileUserSidebarMenu.module.scss";
import { MobileUserSidebarMenuProps } from "./types";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import { UserMainSidebarMenuKey } from "@/shared/types/components/sidebar.types";

const MobileUserSidebarMenu: React.FC<MobileUserSidebarMenuProps> = ({
  menuItems,
  userRole,
  variant = "dark",
  onItemClick,
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleItemClick = (path?: string, key?: UserMainSidebarMenuKey) => {
    if (key) {
      onItemClick?.(key);
      return;
    }
    if (path) {
      navigate(path);
    }
  };

  const isActive = (path?: string) => {
    if (!path) return false;
    return location.pathname === path || location.pathname.startsWith(`${path}/`);
  };

  const getIconColor = (active: boolean) => {
    if (variant === "dark") {
      return active ? "rgba(255,255,255,1)" : "rgba(255,255,255,0.9)";
    }
    return active ? "#212529" : "#495057";
  };

  const renderItemIcon = (icon?: string, active?: boolean) =>
    icon ? (
      <div className={styles.iconBox}>
        <BaseIcon name={icon} size={18} color={getIconColor(!!active)} />
      </div>
    ) : (
      <div className={styles.iconBox} />
    );

  return (
    <div className={`${styles.menuWrapper} ${variant === "light" ? styles.light : ""}`}>
      {menuItems.map((section, sectionIndex) => {
        const visibleItems = section.items.filter((item) =>
          item.allowedRoles && userRole
            ? item.allowedRoles.includes(userRole)
            : true
        );

        if (visibleItems.length === 0) return null;

        return (
          <div key={sectionIndex} className={styles.sectionWrapper}>
            {section.title && (
              <div className={styles.sectionTitle}>{section.title}</div>
            )}
            <Menu className={styles.mobileUserMenu}>
              {visibleItems.map((item, itemIndex) => {
                const active = isActive(item.path);
                const key = `${sectionIndex}-${itemIndex}`;

                return (
                  <MenuItem
                    key={key}
                    className={`${styles.menuItem} ${active ? styles.active : ""}`}
                    icon={renderItemIcon(item.icon, active)}
                    onClick={() => handleItemClick(item.path, item.key as UserMainSidebarMenuKey)}
                    aria-label={item.label}
                  >
                    <div className={styles.itemLabel}>{item.label}</div>
                  </MenuItem>
                );
              })}
            </Menu>
          </div>
        );
      })}
    </div>
  );
};

export default MobileUserSidebarMenu;