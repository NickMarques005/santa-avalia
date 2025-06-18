import { Menu, MenuItem } from "react-pro-sidebar";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import { useNavigationHelpers } from "@/shared/hooks/navigation/helper/useNavigationHelpers";
import { DesktopSidebarMenuProps } from "./types";
import styles from "./DesktopSidebarMenu.module.scss";

const DesktopSidebarMenu = ({
  collapsed,
  rtl,
  menuItems,
  desktopLocation,
  userRole,
}: DesktopSidebarMenuProps) => {
  const desktopNavigation = useNavigationHelpers();

  return (
    <Menu style={{ paddingInline: 10 }}>
      {menuItems.map((menu) => {
        if (!userRole) return null;

        const visibleItems = menu.items.filter((item) =>
          item.allowedRoles?.includes(userRole)
        );
        if (visibleItems.length === 0) return null;

        return (
          <div key={menu.title} className={styles.menuSection}>
            {!collapsed && (
              <div className={styles.menuSectionTitle}>{menu.title}</div>
            )}
            {visibleItems.map((item, index) => {
              const isUnique = visibleItems.length === 1;
              const isFirst = index === 0 && !isUnique;
              const isLast = index === visibleItems.length - 1 && !isUnique;

              const positionClass = isFirst
                ? styles.firstItem
                : isLast
                ? styles.lastItem
                : isUnique
                ? styles.uniqueItem
                : "";

              const isActive =
                decodeURIComponent(desktopLocation.pathname) === item.path;

              const handleNavigate = () => {
                item.path &&
                  desktopNavigation.navigateWithProgress({
                    path: item.path,
                    options: { replace: true },
                  });
              };

              return (
                <MenuItem
                  key={item.path}
                  active={isActive}
                  icon={
                    item.icon && (
                      <BaseIcon name={item.icon} color="#fff" size={18} />
                    )
                  }
                  component={
                    item.path && (
                      <div
                        style={{
                          display: "flex",
                          width: "100%",
                          alignItems: "center",
                          justifyContent: "center",
                          height: "100%",
                          paddingLeft: 0,
                          paddingRight: 0,
                        }}
                        onClick={handleNavigate}
                      />
                    )
                  }
                  className={`${styles.menuItemCustom} ${positionClass}`}
                >
                  {!collapsed && (
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        width: "100%",
                      }}
                    >
                      <span>{item.label}</span>
                      <BaseIcon
                        name={rtl ? "FaChevronLeft" : "FaChevronRight"}
                        color={isActive ? "#fff" : "#b0adad"}
                        size={14}
                      />
                    </div>
                  )}
                </MenuItem>
              );
            })}
          </div>
        );
      })}
    </Menu>
  );
};

export default DesktopSidebarMenu;
