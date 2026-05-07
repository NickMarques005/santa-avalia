import clsx from "clsx";
import styles from "./BaseNavSidebar.module.scss";
import type { BaseNavSidebarProps } from "./types";
import NavSidebarParentItem from "./components/NavSidebarParentItem";

const BaseNavSidebar = ({
  sections,
  variant = "subtle",
  scheme = "neutral",
  collapsible = false,
  className,
}: BaseNavSidebarProps) => (
  <aside
    className={clsx(styles.sidebar, styles[`scheme-${scheme}`], className)}
  >
    <nav>
      {sections.map((section) => (
        <div key={section.title} className={styles.section}>
          {section.title && (
            <p className={styles.sectionTitle}>{section.title}</p>
          )}
          <ul className={styles.list}>
            {section.items.map((item) => (
              <NavSidebarParentItem
                key={item.path}
                item={item}
                variant={variant}
                collapsible={collapsible}
              />
            ))}
          </ul>
        </div>
      ))}
    </nav>
  </aside>
);

export default BaseNavSidebar;
