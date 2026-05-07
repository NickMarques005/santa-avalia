import NavSidebarChildItem from "./NavSidebarChildItem";
import { NavLink, useLocation } from "react-router-dom";
import clsx from "clsx";
import { useState } from "react";
import { NavSidebarParentItemProps } from "../types";
import styles from "../BaseNavSidebar.module.scss";
import { LuChevronDown, LuChevronRight } from "react-icons/lu";
const NavSidebarParentItem = ({
  item,
  variant,
  collapsible
}: NavSidebarParentItemProps) => {
  const location = useLocation();
  const hasChildren = !!item.children?.length;
  const isParentOfCurrent = item.children?.some(child => decodeURIComponent(location.pathname) === child.path);
  const isSelfActive = decodeURIComponent(location.pathname) === item.path;
  const [isOpen, setIsOpen] = useState(hasChildren && collapsible ? isParentOfCurrent || isSelfActive : true);
  return <li className={styles.item}>
      <div className={clsx(styles.linkContainer, styles[`linkContainer__${variant}`], {
      [styles.linkContainerActive]: isSelfActive,
      [styles[`linkContainerActive__${variant}`]]: isSelfActive && !isParentOfCurrent,
      [styles.linkContainerParentActive]: isParentOfCurrent,
      [styles[`linkContainerParentActive__${variant}`]]: isParentOfCurrent
    })}>
        <NavLink to={item.path} className={styles.link}>
          <div className={styles.itemContent}>
            {item.icon && <span className={styles.iconWrap}>
                {item.icon && <item.icon size={15} color="currentColor" />}
              </span>}
            <span className={styles.linkLabel}>{item.label}</span>
          </div>
        </NavLink>

        {collapsible && hasChildren && <button className={styles.toggle} onClick={() => setIsOpen(prev => !prev)} aria-label={isOpen ? "Recolher" : "Expandir"} aria-expanded={isOpen}>
            {isOpen ? <LuChevronDown color="currentColor" /> : <LuChevronRight color="currentColor" />}
          </button>}
      </div>

      {hasChildren && isOpen && <ul className={styles.children}>
          {item.children!.map(child => <NavSidebarChildItem key={child.path} item={child} variant={variant} />)}
        </ul>}
    </li>;
};
export default NavSidebarParentItem;