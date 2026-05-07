import { useState } from "react";
import clsx from "clsx";
import MobileNavItem from "./MobileNavItem";
import styles from "../BaseMobileNavSidebar.module.scss";
import { MobileNavSectionProps } from "../types";
import { LuChevronDown } from "react-icons/lu";
const MobileNavSection = ({
  section,
  variant,
  onNavigate
}: MobileNavSectionProps) => {
  const [isOpen, setIsOpen] = useState(false); // recolhido por padrão

  return <div className={styles.section}>
      <button className={styles.sectionHeader} onClick={() => setIsOpen(prev => !prev)} aria-expanded={isOpen}>
        <span className={styles.sectionTitle}>{section.title}</span>
        <span className={clsx(styles.sectionChevron, {
        [styles.sectionChevronOpen]: isOpen
      })}>
          <LuChevronDown size={14} color="currentColor" />
        </span>
      </button>

      {isOpen && <ul className={styles.sectionList}>
          {section.items.map(item => <MobileNavItem key={item.path} item={item} variant={variant} onNavigate={onNavigate} />)}
        </ul>}
    </div>;
};
export default MobileNavSection;