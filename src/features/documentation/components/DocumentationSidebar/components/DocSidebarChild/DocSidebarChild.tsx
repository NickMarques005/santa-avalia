import { NavLink } from "react-router-dom";
import { DocSidebarChildProps } from "./types";
import { docPath } from "@/shared/constants/paths/main/documentationPaths";
import styles from "./DocSidebarChild.module.scss";

const DocSidebarChild = ({ item }: DocSidebarChildProps) => (
  <li>
    <NavLink
      to={docPath(item.slug)}
      className={({ isActive }) =>
        [styles.child, isActive ? styles.childActive : ""]
          .filter(Boolean)
          .join(" ")
      }
    >
      {item.title}
    </NavLink>
  </li>
);

export default DocSidebarChild;
