import React from "react";
import { NavLink } from "react-router-dom";
import styles from "./MainSidebarMenu.module.scss";
import { SidebarMenuItem } from "@/shared/types/components/sidebar.types";
import { MainSidebarMenuProps } from "./types";

const MainSidebarMenu: React.FC<MainSidebarMenuProps> = ({
  menuItems = [],
  userRole,
}) => {
  return (
    <nav className={styles.menuWrapper}>
      {menuItems.map((section, sidx) => {
        const visible = section.items.filter((item) =>
          item.allowedRoles && userRole
            ? item.allowedRoles.includes(userRole)
            : true,
        );
        if (visible.length === 0) return null;

        return (
          <div key={sidx} className={styles.sectionWrapper}>
            {section.title && (
              <div className={styles.sectionTitle}>{section.title}</div>
            )}
            <ul>
              {visible.map((item: SidebarMenuItem, idx) => (
                <li key={`${sidx}-${idx}`}>
                  <NavLink
                    to={item.path!}
                    className={({ isActive }) =>
                      `${styles.menuItem} ${isActive ? styles.active : ""}`
                    }
                    aria-label={item.label}
                    end
                  >
                    {() => (
                      <>
                        <div className={styles.iconBox}>
                          {item.icon && (
                            <item.icon
                              size={18}
                            />
                          )}
                        </div>
                        <span className={styles.itemLabel}>{item.label}</span>
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        );
      })}
    </nav>
  );
};

export default MainSidebarMenu;