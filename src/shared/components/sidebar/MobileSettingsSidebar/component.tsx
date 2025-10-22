// src/features/settings/components/sidebar/SettingsSidebar.tsx
import { Menu, MenuItem } from "react-pro-sidebar";
import { useLocation } from "react-router-dom";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import styles from "./SettingsSidebar.module.scss";
import { settingsSidebarOptions } from "@/shared/constants/options/sidebar/SettingsSidebar.options";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";

const SettingsSidebar = () => {
  const location = useLocation();
  const { navigateTo } = useNavigationHelper();

  return (
    <aside className={styles.settingsSidebar}>
      <Menu>
        {settingsSidebarOptions.map((group) => (
          <div key={group.title} className={styles.menuSection}>
            <div className={styles.menuSectionTitle}>{group.title}</div>
            {group.items.map((item) => {
              const isActive = decodeURIComponent(location.pathname) === item.path;
              return (
                <MenuItem
                  key={item.path}
                  active={isActive}
                  icon={item.icon && (
                      <BaseIcon name={item.icon} color="#bdbdbd" size={16} />
                    )}
                  onClick={() => item.path && navigateTo(item.path)}
                  className={styles.menuItem}
                >
                  {item.label}
                </MenuItem>
              );
            })}
          </div>
        ))}
      </Menu>
    </aside>
  );
};

export default SettingsSidebar;
