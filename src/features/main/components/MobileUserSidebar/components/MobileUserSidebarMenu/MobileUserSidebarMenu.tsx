import React from "react";
import { NavLink } from "react-router-dom";
import styles from "./MobileUserSidebarMenu.module.scss";
import { MobileUserSidebarMenuProps } from "./types";
import { UserMainSidebarMenuKey } from "@/shared/types/components/sidebar.types";
import { IconType } from "react-icons";

const MobileUserSidebarMenu: React.FC<MobileUserSidebarMenuProps> = ({
  menuItems,
  userRole,
  variant = "dark",
  onItemClick,
}) => {
  const getIconColor = (active: boolean) => {
    if (variant === "dark") {
      return active ? "rgba(255,255,255,1)" : "rgba(255,255,255,0.9)";
    }
    return active ? "#212529" : "#495057";
  };

  const renderIcon = (Icon?: IconType, active?: boolean) => (
    <div className={styles.iconBox}>
      {Icon && <Icon size={18} color={getIconColor(!!active)} />}
    </div>
  );

  return (
    <div
      className={`${styles.menuWrapper} ${styles.mobileUserMenu} ${variant === "light" ? styles.light : ""}`}
    >
      {menuItems.map((section, sectionIndex) => {
        const visibleItems = section.items.filter((item) =>
          item.allowedRoles && userRole
            ? item.allowedRoles.includes(userRole)
            : true,
        );
        if (visibleItems.length === 0) return null;

        return (
          <div key={sectionIndex} className={styles.sectionWrapper}>
            {section.title && (
              <div className={styles.sectionTitle}>{section.title}</div>
            )}
            <ul  style={{ listStyle: "none" }}>
              {visibleItems.map((item, itemIndex) => {
                const itemKey = `${sectionIndex}-${itemIndex}`;

                // Itens com path - link de navegação
                if (item.path) {
                  return (
                    <li key={itemKey}>
                      <NavLink
                        to={item.path}
                        className={({ isActive }) =>
                          `${styles.menuItem} ${isActive ? styles.active : ""}`
                        }
                        aria-label={item.label}
                        end
                      >
                        {({ isActive }) => (
                          <>
                            {renderIcon(item.icon, isActive)}
                            <span className={styles.itemLabel}>{item.label}</span>
                          </>
                        )}
                      </NavLink>
                    </li>
                  );
                }

                // Itens com key - ação (botão)
                return (
                  <li key={itemKey}>
                    <button
                      className={styles.menuItem}
                      onClick={() =>
                        onItemClick?.(item.key as UserMainSidebarMenuKey)
                      }
                      aria-label={item.label}
                      type="button"
                    >
                      {renderIcon(item.icon, false)}
                      <span className={styles.itemLabel}>{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        );
      })}
    </div>
  );
};

export default MobileUserSidebarMenu;