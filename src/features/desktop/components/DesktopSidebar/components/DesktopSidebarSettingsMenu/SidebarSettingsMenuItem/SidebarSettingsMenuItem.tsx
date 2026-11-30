import { MenuItem } from "react-pro-sidebar";
import { Link } from "react-router-dom";
import {
  DesktopSidebarMenuKey,
  SidebarMenuItem,
} from "@/shared/types/components/sidebar.types";
import { forwardRef, Ref } from "react";
import DesktopSidebarIconWrapper from "../../DesktopSidebarIconWrapper";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa6";

interface Props {
  item: SidebarMenuItem;
  collapsed: boolean;
  rtl: boolean;
  className: string;
  onClick: (key: DesktopSidebarMenuKey) => void;
  isToggleOpen: boolean;
}

const SidebarSettingsMenuItem = forwardRef<HTMLDivElement, Props>(
  ({ item, collapsed, rtl, className, isToggleOpen, onClick }, ref) => {
    const renderContent = () => {
      if (item.key) {
        return (
          <button
            onClick={() => onClick(item.key as DesktopSidebarMenuKey)}
            style={{
              display: "flex",
              width: "100%",
              alignItems: "center",
              justifyContent: "center",
              height: "100%",
              paddingLeft: 0,
              paddingRight: 0,
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "inherit",
              textAlign: "left",
            }}
          />
        );
      } else {
        return (
          <Link
            to={item.path!}
            style={{
              display: "flex",
              width: "100%",
              alignItems: "center",
              justifyContent: "center",
              height: "100%",
              paddingLeft: 0,
              paddingRight: 0,
              textDecoration: "none",
              color: "inherit",
            }}
          />
        );
      }
    };
    return (
      <MenuItem
        ref={ref as Ref<HTMLLIElement>}
        icon={
          <DesktopSidebarIconWrapper isToggleOpen={isToggleOpen} item={item} />
        }
        component={renderContent()}
        className={className}
      >
        {!collapsed && (
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              width: "100%",
              paddingLeft: collapsed ? 0 : 5,
              paddingRight: collapsed ? 0 : 10,
            }}
          >
            <span>{item.label}</span>
            {rtl ? (
              <FaChevronLeft color="currentColor" />
            ) : (
              <FaChevronRight color="currentColor" />
            )}
          </div>
        )}
      </MenuItem>
    );
  },
);
export default SidebarSettingsMenuItem;
