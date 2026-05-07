import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./CustomCollapsibleSection.module.scss";
import { CustomCollapsibleSectionProps } from "./types";
import clsx from "clsx";
import { FaChevronDown } from "react-icons/fa6";
const CustomCollapsibleSection: React.FC<CustomCollapsibleSectionProps> = ({
  titleContent,
  extraContent,
  collapsibleContent,
  defaultExpanded = false,
  className,
  collapsibleContentClassName,
  onToggle,
  headerClassName
}) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const toggleExpanded = () => {
    const newState = !isExpanded;
    setIsExpanded(newState);
    onToggle?.(newState);
  };
  return <div className={clsx(styles.container, className)}>
            <div className={clsx(styles.header, headerClassName)}>
                <div className={styles.headerLeft}>
                    {titleContent}
                    {extraContent && <div className={styles.extraContent}>
                            {extraContent}
                        </div>}
                </div>

                <div className={styles.headerRight}>
                    <button className={styles.toggleButton} onClick={toggleExpanded} aria-expanded={isExpanded} aria-label={isExpanded ? "Recolher" : "Expandir"}>
                        <motion.div animate={{
            rotate: isExpanded ? 180 : 0
          }} transition={{
            duration: 0.2,
            ease: "easeInOut"
          }}>
                            <FaChevronDown size={14} color="#64748b" />
                        </motion.div>
                    </button>
                </div>
            </div>

            <AnimatePresence initial={false}>
                {isExpanded && <motion.div initial={{
        height: 0,
        opacity: 0
      }} animate={{
        height: "auto",
        opacity: 1
      }} exit={{
        height: 0,
        opacity: 0
      }} transition={{
        height: {
          duration: 0.3,
          ease: "easeInOut"
        },
        opacity: {
          duration: 0.2,
          ease: "easeInOut"
        }
      }} className={styles.collapsibleWrapper}>
                        <div className={clsx(styles.collapsibleContent, collapsibleContentClassName)}>
                            {collapsibleContent}
                        </div>
                    </motion.div>}
            </AnimatePresence>
        </div>;
};
export default CustomCollapsibleSection;