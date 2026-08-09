import React from "react";
import { LuChevronDown } from "react-icons/lu";
import styles from "./SettingsMobileNavTrigger.module.scss";
import { useActiveSettingsNavItem } from "../../../../hooks/useActiveSettingsNavItem";

interface SettingsMobileNavTriggerProps {
  onOpen: () => void;
}

const SettingsMobileNavTrigger: React.FC<SettingsMobileNavTriggerProps> = ({
  onOpen,
}) => {
  const active = useActiveSettingsNavItem();

  return (
    <button
      type="button"
      className={styles.trigger}
      onClick={onOpen}
      aria-haspopup="dialog"
    >
      <span className={styles.crumbs}>
        {active?.groupTitle && (
          <>
            <span className={styles.groupLabel}>{active.groupTitle}</span>
            <span className={styles.sep}>/</span>
          </>
        )}
        <span className={styles.current}>
          {active?.label ?? "Configurações"}
        </span>
      </span>

      <LuChevronDown size={18} className={styles.chevron} />
    </button>
  );
};

export default SettingsMobileNavTrigger;
