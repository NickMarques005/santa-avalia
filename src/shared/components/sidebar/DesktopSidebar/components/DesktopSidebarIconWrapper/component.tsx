import BaseIcon from "@/shared/components/icon/BaseIcon";
import DesktopSidebarBadge from "../DesktopSidebarBadge";
import styles from "./DesktopSidebarIconWrapper.module.scss";
import { DesktopSidebarIconWrapperProps } from "./types";

const DesktopSidebarIconWrapper = ({ item, isToggleOpen }: DesktopSidebarIconWrapperProps) => {
  const renderIcon = isToggleOpen && item.iconActive ? item.iconActive : item.icon || "";

  return (
    <div className={styles.wrapper}>
      <BaseIcon name={renderIcon} color="#fff" size={18} />
      {item.key &&
        <div className={styles.badgeContainer}>
          <DesktopSidebarBadge item={item} />
        </div>
      }
    </div>
  );
}

export default DesktopSidebarIconWrapper;