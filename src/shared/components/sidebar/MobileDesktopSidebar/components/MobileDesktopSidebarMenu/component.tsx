import { Menu, MenuItem } from "react-pro-sidebar";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import { MobileDesktopSidebarMenuProps } from "./types";
import styles from "./MobileDesktopSidebarMenu.module.scss";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";

const MobileDesktopSidebarMenu = ({
  menuItems,
  desktopLocation,
  userRole,
}: MobileDesktopSidebarMenuProps) => {
  const { navigateTo } = useNavigationHelper();

  const currentPath = decodeURIComponent(desktopLocation.pathname).replace(/\/$/, "");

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
            <div className={styles.menuSectionTitle}>{menu.title}</div>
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

              const itemPathNormalized = (item.path || "").replace(/\/$/, "");

              const isActive =
                itemPathNormalized !== "" &&
                (currentPath === itemPathNormalized || currentPath.startsWith(itemPathNormalized + "/"));

              const handleNavigate = () => {
                if (item.path) navigateTo(item.path);
              };

              return (
                <MenuItem
                  key={item.path ?? `${menu.title}-${index}`}
                  active={isActive}
                  icon={
                    item.icon ? <BaseIcon name={item.icon} color="#fff" size={18} /> : undefined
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
                          paddingLeft: 5,
                          paddingRight: 10,
                        }}
                        onClick={handleNavigate}
                      />
                    )
                  }
                  className={`${styles.menuItemCustom} ${positionClass}`}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      width: "100%",
                    }}
                  >
                    <span className={styles.label}>{item.label}</span>
                    <BaseIcon
                      name="FaChevronRight"
                      color={isActive ? "#fff" : "#b0adad"}
                      size={14}
                    />
                  </div>
                </MenuItem>
              );
            })}
          </div>
        );
      })}
    </Menu>
  );
};

export default MobileDesktopSidebarMenu;