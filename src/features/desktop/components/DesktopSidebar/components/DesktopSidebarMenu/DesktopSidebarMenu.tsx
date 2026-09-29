import { Menu, MenuItem } from "react-pro-sidebar";
import MuiTooltip from "@/shared/mui/components/tooltip/MuiTooltip";
import { DesktopSidebarMenuProps } from "./types";
import styles from "./DesktopSidebarMenu.module.scss";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import clsx from "clsx";
import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

const DesktopSidebarMenu = ({
  collapsed,
  rtl,
  menuItems,
  desktopLocation,
  userRole,
}: DesktopSidebarMenuProps) => {
  const { navigateTo } = useNavigationHelper();
  const tooltipPlacement = rtl ? ("left" as const) : ("right" as const);
  const currentPath = decodeURIComponent(desktopLocation.pathname).replace(
    /\/$/,
    "",
  );
  return (
    <Menu
      style={{
        paddingInline: 10,
      }}
    >
      {menuItems.map((menu) => {
        if (!userRole) return null;
        const visibleItems = menu.items.filter((item) =>
          item.allowedRoles?.includes(userRole),
        );
        if (visibleItems.length === 0) return null;
        return (
          <div
            key={menu.title}
            className={clsx(styles.menuSection, collapsed && styles.collapsed)}
          >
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
              const itemPathNormalized = (item.path || "").replace(/\/$/, "");
              const isActive =
                itemPathNormalized !== "" &&
                (currentPath === itemPathNormalized ||
                  currentPath.startsWith(itemPathNormalized + "/"));
              const handleNavigate = () => {
                if (item.path) navigateTo(item.path);
              };

              // Tooltip: só "ativa" o hover quando collapsed (se não, o tooltip fica desativado)
              return (
                <MuiTooltip
                  key={item.path ?? `${menu.title}-${index}`}
                  title={item.label}
                  placement={tooltipPlacement}
                  arrow
                  enterDelay={300}
                  leaveDelay={80}
                  disableHoverListener={!collapsed}
                >
                  <MenuItem
                    active={isActive}
                    icon={
                      item.icon
                        ? item.icon && <item.icon color="#fff" size={18} />
                        : undefined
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
                            paddingLeft: collapsed ? 0 : 5,
                            paddingRight: collapsed ? 0 : 10,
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
                        <span className={styles.label}>{item.label}</span>
                        {rtl ? (
                          <LuChevronLeft color="currentColor" />
                        ) : (
                          <LuChevronRight color="currentColor" />
                        )}
                      </div>
                    )}
                  </MenuItem>
                </MuiTooltip>
              );
            })}
          </div>
        );
      })}
    </Menu>
  );
};

export default DesktopSidebarMenu;
