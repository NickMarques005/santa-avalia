import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import clsx from "clsx";
import styles from "../BaseMobileNavSidebar.module.scss";
import { MobileNavItemProps } from "../types";
import { LuChevronDown, LuChevronRight } from "react-icons/lu";
const MobileNavItem = ({
  item,
  variant,
  onNavigate
}: MobileNavItemProps) => {
  const location = useLocation();
  const hasChildren = !!item.children?.length;
  const isParentOfCurrent = item.children?.some(child => decodeURIComponent(location.pathname) === child.path);
  const isSelfActive = decodeURIComponent(location.pathname) === item.path;
  const [isOpen, setIsOpen] = useState(isParentOfCurrent || isSelfActive);
  return <li className={styles.item}>
      <div className={clsx(styles.linkContainer, styles[`linkContainer__${variant}`], {
      [styles.linkContainerActive]: isSelfActive,
      [styles[`linkContainerActive__${variant}`]]: isSelfActive && !isParentOfCurrent,
      [styles.linkContainerParentActive]: isParentOfCurrent,
      [styles[`linkContainerParentActive__${variant}`]]: isParentOfCurrent
    })}>
        <NavLink to={item.path} className={styles.link} onClick={onNavigate}>
          <div className={styles.itemContent}>
            {item.icon && <span className={styles.iconWrap}>
                {item.icon && <item.icon size={15} color="currentColor" />}
              </span>}
            <span className={styles.linkLabel}>{item.label}</span>
          </div>
        </NavLink>

        {hasChildren && <button className={styles.toggle} onClick={() => setIsOpen(prev => !prev)} aria-label={isOpen ? "Recolher" : "Expandir"} aria-expanded={isOpen}>
            {isOpen ? <LuChevronDown color="currentColor" /> : <LuChevronRight color="currentColor" />}
          </button>}
      </div>

      {hasChildren && isOpen && <ul className={styles.children}>
          {item.children!.map(child => <li key={child.path}>
              <NavLink to={child.path} className={({
          isActive
        }) => clsx(styles.childLink, styles[`childLink__${variant}`], {
          [styles.childLinkActive]: isActive,
          [styles[`childLinkActive__${variant}`]]: isActive
        })} onClick={onNavigate}>
                {child.label}
              </NavLink>
            </li>)}
        </ul>}
    </li>;
};
export default MobileNavItem;