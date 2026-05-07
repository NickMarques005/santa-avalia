import { useState } from "react";
import { DocSidebarItemProps } from "./types";
import { NavLink } from "react-router-dom";
import styles from "./DocsSidebarItem.module.scss";
import { docPath } from "@/shared/constants/paths/main/documentationPaths";
import DocSidebarChild from "../DocSidebarChild";

const DocSidebarItem = ({ item, currentSlug }: DocSidebarItemProps) => {
  const hasChildren = !!item.children?.length;
  const isParentOfCurrent = item.children?.some(
    (child) => child.slug === currentSlug,
  );
  const isSelfActive = currentSlug === item.slug;

  const [isOpen, setIsOpen] = useState(isParentOfCurrent || isSelfActive);

  return (
    <li className={styles.item}>
      <div className={styles.itemHeader}>
        <NavLink
          to={docPath(item.slug)}
          className={({ isActive }) =>
            [
              styles.link,
              isActive || isParentOfCurrent ? styles.linkActive : "",
            ]
              .filter(Boolean)
              .join(" ")
          }
        >
          {item.title}
        </NavLink>

        {hasChildren && (
          <button
            className={[styles.toggle, isOpen ? styles.toggleOpen : ""]
              .filter(Boolean)
              .join(" ")}
            onClick={() => setIsOpen((prev) => !prev)}
            aria-label={isOpen ? "Recolher" : "Expandir"}
          >
            ›
          </button>
        )}
      </div>

      {hasChildren && isOpen && (
        <ul className={styles.children}>
          {item.children!.map((child) => (
            <DocSidebarChild
              key={child.slug}
              currentSlug={child.slug}
              item={child}
            />
          ))}
        </ul>
      )}
    </li>
  );
};

export default DocSidebarItem;
