import React, { useCallback } from "react";
import ReactDOM from "react-dom";
import clsx from "clsx";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import styles from "./SelectDropdown.module.scss";
import { SelectDropdownProps } from "./types";
import { motion, AnimatePresence } from "framer-motion";
import { useSelectDropdown } from "./hooks/useSelectDropdown";
import { useClickOutsideComponent } from "@/shared/hooks/ui/useClickOutsideComponent";
import { Z_INDEX } from "@/shared/styles/utils/z-index";
import { useDropdownPosition } from "@/shared/hooks/ui/dropdown/useDropdownPosition";

const SelectDropdown = <T extends string = string>({
  options,
  selected,
  onChange,
  placeholder = "Selecionar...",
  toggleDropdownStyle,
  containerDropdownStyle,
  dropdownMaxWidth = 250,
  iconName,
  selectedIconName,
  showHeader = false,
  title,
  titleIconName,
  labelText,
  context = "default"
}: SelectDropdownProps<T>) => {
  const {
    open,
    toggleOpen,
    close,
    containerRef
  } = useSelectDropdown();

  const refTriggerCallback = useCallback((node: HTMLButtonElement | HTMLDivElement | null) => {
    containerRef.current = node;
  }, [containerRef]);

  const dropdownRef = React.useRef<HTMLDivElement>(null);
  useClickOutsideComponent({ componentRef: dropdownRef, onClickOutside: close, triggerRef: containerRef });
  const { position, maxHeight } = useDropdownPosition(containerRef, dropdownRef, open, 8, {
    preferredPlacement: "bottom",
    maxWidth: dropdownMaxWidth,
    matchTriggerWidth: false,
  });

  const selectedOption = options.find(opt => opt.value === selected);
  const selectedLabel = selectedOption?.label ?? placeholder;
  const selectedOptionIconName = selectedOption?.iconName;

  const handleDropdownZIndex = () => {
    switch (context) {
      case "default":
        return Z_INDEX.dropdown;
      case "modal":
        return Z_INDEX.modal + 10;
      case "floating-panel":
        return Z_INDEX.floating_panel + 10;
      default:
        return Z_INDEX.dropdown;
    }
  }

  return (
    <div className={styles.selectDropdownContainer} style={containerDropdownStyle}>
      {labelText && (
        <div className={styles.labelContainer}>
          {labelText}
        </div>
      )}
      <div
        className={styles.container}
        onClick={toggleOpen}
        ref={refTriggerCallback}
        style={toggleDropdownStyle}
      >
        {(selectedOptionIconName || selectedIconName || iconName) && (
          <BaseIcon
            name={selectedOptionIconName || selectedIconName || iconName!}
            size={18}
            color="#6b7280"
          />
        )}
        <span className={styles.label}>{selectedLabel}</span>
        <BaseIcon
          name="FaChevronDown"
          size={14}
          color="#6b7280"
          style={{
            transform: open ? "rotate(180deg)" : "rotate(0)",
            transition: "transform 0.2s ease",
          }}
        />
      </div>

      {ReactDOM.createPortal(
        <AnimatePresence>
          {open && (
            <motion.div
              ref={dropdownRef}
              className={styles.dropdown}
              style={{
                top: position.top,
                left: position.left,
                minWidth: position.width,
                maxWidth: dropdownMaxWidth,
                maxHeight: maxHeight ?? undefined,
                position: "fixed",
                zIndex: handleDropdownZIndex(),
                overflow: maxHeight ? "auto" : undefined,
              }}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.15 }}
            >
              {showHeader && (
                <div className={styles.dropdownHeader}>
                  {titleIconName && (
                    <BaseIcon name={titleIconName} size={16} color="#9ca3af" />
                  )}
                  <span className={styles.dropdownTitle}>{title}</span>
                </div>
              )}
              {options.map(option => (
                <div
                  key={option.value}
                  className={clsx(styles.option, {
                    [styles.active]: selected === option.value,
                  })}
                  onClick={() => {
                    onChange(option.value);
                    close();
                  }}
                >
                  {option.iconName && (
                    <BaseIcon
                      name={option.iconName}
                      size={16}
                      color="#6b7280"
                      style={{ marginRight: 8 }}
                    />
                  )}
                  {option.label}
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>,
        document.body
      )}
    </div>
  );
};

export default SelectDropdown;