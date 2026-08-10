// src/shared/components/sidebar/MobileMainSidebarMenu.tsx
import React from "react";
import { Menu, MenuItem } from "react-pro-sidebar";
import { Link, useLocation } from "react-router-dom";
import styles from "./MobileMainSidebarMenu.module.scss";
import { SidebarMenuItem } from "@/shared/types/components/sidebar.types";
import { MobileMainSidebarMenuProps } from "./types";

const MobileMainSidebarMenu: React.FC<MobileMainSidebarMenuProps> = ({
  menuItems = [],
  userRole,
  onNavigate,
}) => {
  const { pathname } = useLocation();

  if (!menuItems || menuItems.length === 0) return null;

  return (
    <Menu className={styles.mobileMenu} aria-label="Menu principal (mobile)">
      {menuItems.map((section, sidx) => {
        const visible = section.items.filter((it) =>
          it.allowedRoles && typeof userRole !== "undefined"
            ? it.allowedRoles.includes(userRole)
            : true,
        );

        if (visible.length === 0) return null;

        return (
          <div key={sidx} className={styles.sectionWrapper}>
            {section.title && (
              <p className={styles.sectionTitle}>{section.title}</p>
            )}

            {visible.map((item: SidebarMenuItem, idx: number) => {
              const key = `${sidx}-${idx}`;
              const isActive = item.path ? pathname === item.path : false;
              const Icon = item.icon;

              return (
                <MenuItem
                  key={key}
                  className={`${styles.menuItem} ${isActive ? styles.menuItemActive : ""}`}
                  component={
                    item.path ? (
                      <Link
                        to={item.path}
                        onClick={() => onNavigate?.(item.path!)}
                        aria-current={isActive ? "page" : undefined}
                        aria-label={item.label}
                      />
                    ) : undefined
                  }
                  icon={
                    Icon ? (
                      <div className={styles.iconBox} aria-hidden="true">
                        <Icon size={18} />
                      </div>
                    ) : (
                      <div className={styles.iconBox} />
                    )
                  }
                >
                  <span className={styles.itemLabel}>{item.label}</span>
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
