import React, { useState } from "react";
import clsx from "clsx";
import { motion, AnimatePresence } from "framer-motion";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import { useCanHover } from "@/shared/hooks/ui/useCanHover";
import styles from "./SelectableWrapper.module.scss";

export type SelectableWrapperPosition =
  | "top-left"
  | "top-right"
  | "bottom-left"
  | "bottom-right";

interface SelectableWrapperProps {
  children: React.ReactNode;
  selected: boolean;
  onToggle: () => void;
  ariaLabel: string;
  checkboxColor?: string;
  checkboxSize?: number;
  position?: SelectableWrapperPosition;
  className?: string;
}

const SelectableWrapper: React.FC<SelectableWrapperProps> = ({
  children,
  selected,
  onToggle,
  ariaLabel,
  checkboxColor = "#e81a1a",
  checkboxSize = 18,
  position = "top-left",
  className,
}) => {
  const canHover = useCanHover();
  const [isHovered, setIsHovered] = useState(false);

  const isVisible = selected || !canHover || isHovered;

  return (
    <div
      className={clsx(
        styles.wrapper,
        selected && styles.wrapperSelected,
        className,
      )}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <AnimatePresence>
        {isVisible && (
          <motion.div
            key="selectable-checkbox"
            className={clsx(
              styles.checkboxSlot,
              styles[`position_${position}`],
            )}
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.82 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.82 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
          >
            <DefaultCheckbox
              checked={selected}
              onChange={onToggle}
              size={checkboxSize}
              ariaLabel={ariaLabel}
              color={checkboxColor}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {children}
    </div>
  );
};

export default SelectableWrapper;
