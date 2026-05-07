import { useCallback } from "react";
import clsx from "clsx";
import { MAIN_LAYOUT_SCROLL_ID } from "@/shared/constants/layout/scroll.constants";
import styles from "./DocTableContents.module.scss";
import {
  TocItem,
  useActiveSection,
} from "@/features/documentation/hooks/useTableOfContents";

interface DocTableOfContentsProps {
  items: TocItem[];
}

const DocTableOfContents = ({ items }: DocTableOfContentsProps) => {
  const activeId = useActiveSection(items, MAIN_LAYOUT_SCROLL_ID);

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
      e.preventDefault();

      const scrollContainer = document.getElementById(MAIN_LAYOUT_SCROLL_ID);
      const target = document.getElementById(id);
      if (!target) return;

      if (scrollContainer) {
        // Scroll dentro do container customizado (não o window)
        const containerTop = scrollContainer.getBoundingClientRect().top;
        const targetTop = target.getBoundingClientRect().top;
        const offset =
          targetTop - containerTop + scrollContainer.scrollTop - 88;

        scrollContainer.scrollTo({ top: offset, behavior: "smooth" });
      } else {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    },
    [],
  );

  if (items.length === 0) return null;

  return (
    <aside className={styles.aside}>
      <div className={styles.inner}>
        <p className={styles.label}>Nesta página</p>
        <nav aria-label="Navegação desta página">
          <ul className={styles.list}>
            {items.map((item) => (
              <li key={item.id} className={styles.listItem}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleClick(e, item.id)}
                  className={clsx(
                    styles.link,
                    item.level === 3 && styles.linkNested,
                    activeId === item.id && styles.linkActive,
                  )}
                >
                  {activeId === item.id && (
                    <span className={styles.activePip} aria-hidden />
                  )}
                  {item.text}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </aside>
  );
};

export default DocTableOfContents;
