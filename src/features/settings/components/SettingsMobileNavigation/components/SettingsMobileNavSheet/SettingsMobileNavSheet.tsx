import React from "react";
import { NavLink } from "react-router-dom";
import clsx from "clsx";
import styles from "./SettingsMobileNavSheet.module.scss";
import { settingsNavSidebarSections } from "@/features/settings/constants/settingsNavSidebar.sections";

interface SettingsMobileNavSheetProps {
  onNavigate: () => void;
}

const SettingsMobileNavSheet: React.FC<SettingsMobileNavSheetProps> = ({
  onNavigate,
}) => {
  return (
    <nav className={styles.nav}>
      {settingsNavSidebarSections.map((section) => (
        <div key={section.title} className={styles.section}>
          {section.title && (
            <p className={styles.sectionTitle}>{section.title}</p>
          )}
          <ul className={styles.list}>
            {section.items.map((item) => {
              const Icon = item.icon;
              return (
                <li key={item.path}>
                  <NavLink
                    to={item.path}
                    onClick={onNavigate}
                    className={({ isActive }) =>
                      clsx(styles.link, isActive && styles.linkActive)
                    }
                  >
                    {Icon && <Icon className={styles.icon} size={18} />}
                    <span className={styles.label}>{item.label}</span>
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
};

export default SettingsMobileNavSheet;
