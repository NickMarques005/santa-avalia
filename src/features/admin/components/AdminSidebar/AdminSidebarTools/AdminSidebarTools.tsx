import React, { Ref } from "react";
import { Menu } from "react-pro-sidebar";
import styles from "../AdminSidebar.module.scss";
import { AdminSidebarToolsProps } from "./types";
import UserAccountItem from "@/shared/components/navigation/sidebar/sub-components/UserAccountItem";
import SidebarToggleMenuItem from "@/shared/components/navigation/sidebar/sub-components/SidebarToggleMenuItem";
import { AdminSidebarMenuKey } from "@/shared/types/components/sidebar.types";

const AdminSidebarToolsMenu: React.FC<AdminSidebarToolsProps> = ({
  settingsItems = [],
  handleOptionClick,
  accountImageUri,
  accountName,
  accountEmail,
  toggles
}) => {
  return (
    <div style={{ width: "100%" }}>
      <Menu style={{ paddingInline: 8 }}>
        {settingsItems.map((item, idx) => {
          const menuItemKey = item.key ?? `tools-${idx}`;

          const itemKey = item.key as AdminSidebarMenuKey | undefined;
          const toggle = itemKey ? toggles[itemKey] : undefined;
          const ref = toggle?.ref

          const isActive = item.key ? (toggles[item.key]?.isOpen ?? false) : false;

          if (item.isAccount) {
            return (
              <div key={menuItemKey} style={{ display: "flex", width: "100%", justifyContent: "center" }}>
                <UserAccountItem
                  ref={ref as Ref<HTMLDivElement>}
                  collapsed={true}
                  imageUri={accountImageUri}
                  name={accountName}
                  email={accountEmail}
                  onClick={() => item.key && handleOptionClick(item.key as AdminSidebarMenuKey)}
                  className={styles.menuItemCustom}
                  isActive={isActive}
                  variant={"admin"}
                />
              </div>
            );
          }

          return (
            <SidebarToggleMenuItem
              key={menuItemKey}
              ref={ref as Ref<HTMLDivElement>}
              item={item}
              collapsed={true}
              isActive={isActive}
              className={styles.menuItemCustom}
              onClick={(k) => k && handleOptionClick(k as AdminSidebarMenuKey)}
            />
          );
        })}
      </Menu>
    </div>
  );
};

export default AdminSidebarToolsMenu;