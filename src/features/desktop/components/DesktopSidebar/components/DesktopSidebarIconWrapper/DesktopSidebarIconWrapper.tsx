import DesktopSidebarBadge from "../DesktopSidebarBadge";
import styles from "./DesktopSidebarIconWrapper.module.scss";
import { DesktopSidebarIconWrapperProps } from "./types";

const DesktopSidebarIconWrapper = ({
  item,
  isToggleOpen
}: DesktopSidebarIconWrapperProps) => {
  const Icon = isToggleOpen && item.iconActive ? item.iconActive : item.icon || undefined;

  return <div className={styles.wrapper}>
      {Icon && <Icon color="#fff" size={18} />}
      {item.key && <div className={styles.badgeContainer}>
          <DesktopSidebarBadge item={item} />
        </div>}
    </div>;
};

export default DesktopSidebarIconWrapper;