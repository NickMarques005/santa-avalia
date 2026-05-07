import { NavLink } from "react-router-dom";
import styles from "../BaseNavSidebar.module.scss";
import { NavSidebarChildItemProps } from "../types";
import clsx from "clsx";

const NavSidebarChildItem = ({ item, variant }: NavSidebarChildItemProps) => (
  <li>
    <NavLink
      to={item.path}
      className={({ isActive }) =>
        clsx(styles.childLink, styles[`childLink__${variant}`], {
          [styles.childLinkActive]: isActive,
          [styles[`childLinkActive__${variant}`]]: isActive,
        })
      }
    >
      {item.label}
    </NavLink>
  </li>
);

export default NavSidebarChildItem;