import React, { forwardRef } from "react";
import { MenuItem } from "react-pro-sidebar";
import clsx from "clsx";
import styles from "./SidebarToggleMenuItem.module.scss";
import SidebarIconWrapper from "../SidebarIconWrapper";
import { SidebarToggleMenuItemProps } from "./types";

const SidebarToggleMenuItem = forwardRef<
  HTMLDivElement,
  SidebarToggleMenuItemProps
>(
  (
    {
      item,
      collapsed = true,
      iconSize = 20,
      isActive = false,
      className = "",
      onClick,
    },
    ref,
  ) => {
    return (
      <div
        ref={ref as React.Ref<HTMLDivElement>}
        style={{ display: "flex", width: "100%", justifyContent: "center" }}
      >
        <MenuItem
          icon={
            item.icon ? (
              <SidebarIconWrapper
                item={item}
                isActive={!!isActive}
                size={item.iconSize ?? iconSize}
                color="rgba(250,250,250,0.6)"
                activeColor="#fff"
              />
            ) : undefined
          }
          className={clsx(styles.menuItemCustom, className)}
          onClick={() => onClick?.(item.key)}
          title={item.label}
        >
          {!collapsed && <div className={styles.label}>{item.label}</div>}
        </MenuItem>
      </div>
    );
  },
);

export default SidebarToggleMenuItem;
