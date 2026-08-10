import { Ref } from "react";
import { Menu } from "react-pro-sidebar";
import { DesktopSidebarSettingsMenuProps } from "./types";
import styles from "./DesktopSidebarSettingsMenu.module.scss";
import UserAccountItem from "./UserAccountItem";
import SidebarSettingsMenuItem from "./SidebarSettingsMenuItem";
import { DesktopSidebarMenuKey } from "@/shared/types/components/sidebar.types";

const DesktopSidebarSettingsMenu = ({
  rtl,
  collapsed,
  settingsItems,
  accountImageUri,
  accountName,
  accountEmail,
  handleOptionClick,
  toggles,
}: DesktopSidebarSettingsMenuProps) => {
  return (
    <Menu style={{ marginBlock: 20, paddingInline: 10 }}>
      {settingsItems.map((settingsMenu, settingsIndex) =>
        settingsMenu.items.map((item, index) => {
          const isUnique = settingsMenu.items.length === 1;
          const isFirst = index === 0 && !isUnique;
          const isLast = index === settingsMenu.items.length - 1 && !isUnique;
          const handleItemPositionStyle = isFirst
            ? styles.firstItem
            : isLast
              ? styles.lastItem
              : isUnique
                ? styles.uniqueItem
                : "";

          const menuItemKey = `${settingsIndex}-${index}`;

          const itemKey = item.key as DesktopSidebarMenuKey | undefined;
          const toggle = itemKey ? toggles[itemKey] : undefined;
          const ref = toggle?.ref;

          // Itens de conta
          if (item.isAccount) {
            return (
              <UserAccountItem
                key={menuItemKey}
                collapsed={collapsed}
                imageUri={accountImageUri}
                name={accountName}
                email={accountEmail}
                className={`${styles.menuItemCustom} ${styles.userItemContainer} ${handleItemPositionStyle}`}
                ref={ref as Ref<HTMLDivElement>}
                isToggleOpen={item.key ? toggles[item.key]?.isOpen : false}
                onClick={() =>
                  item.key &&
                  handleOptionClick(item.key as DesktopSidebarMenuKey)
                }
              />
            );
          }

          // itens de settings
          return (
            <SidebarSettingsMenuItem
              key={menuItemKey}
              item={item}
              collapsed={collapsed}
              rtl={rtl}
              isToggleOpen={item.key ? toggles[item.key]?.isOpen : false}
              className={`${styles.menuItemCustom} ${handleItemPositionStyle}`}
              ref={ref as Ref<HTMLDivElement>}
              onClick={handleOptionClick}
            />
          );
        }),
      )}
    </Menu>
  );
};

export default DesktopSidebarSettingsMenu;
