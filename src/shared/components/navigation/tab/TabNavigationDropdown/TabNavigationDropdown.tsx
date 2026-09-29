import { useCallback, useRef } from "react";
import ReactDOM from "react-dom";
import clsx from "clsx";
import { motion, AnimatePresence } from "framer-motion";
import { useSelectDropdown } from "@/shared/components/overlay/dropdown/SelectDropdown/hooks/useSelectDropdown";
import { useClickOutsideComponent } from "@/shared/hooks/ui/useClickOutsideComponent";
import { useDropdownPosition } from "@/shared/hooks/ui/dropdown/useDropdownPosition";
import { useOverlayLayer } from "@/app/contexts/local/ui/OverlayLayerContext";
import styles from "./TabNavigationDropdown.module.scss";
import { TabNavigationDropdownProps } from "./types";
import { FaCheck, FaChevronDown } from "react-icons/fa6";

const TabNavigationDropdown = <T extends string = string>({
  tabs,
  activeTab,
  onTabChange,
  placeholder = "Navegação",
  variant = "red",
  showTabIcon = true,
  showLabel = true,
  dropdownIconSize = 18,
  triggerIconSize = 18,
  dropdownMaxWidth = 280,
  disabled = false,
}: TabNavigationDropdownProps<T>) => {
  const { open, toggleOpen, close, containerRef } = useSelectDropdown();
  const { zIndex: dropdownZIndex } = useOverlayLayer();
  const refTriggerCallback = useCallback(
    (node: HTMLDivElement | null) => {
      containerRef.current = node;
    },
    [containerRef],
  );

  const dropdownRef = useRef<HTMLDivElement>(null);
  useClickOutsideComponent({
    componentRef: dropdownRef,
    onClickOutside: close,
    triggerRef: containerRef,
  });

  const { position, maxHeight } = useDropdownPosition(
    containerRef,
    dropdownRef,
    open,
    8,
    {
      preferredPlacement: "bottom",
      maxWidth: dropdownMaxWidth,
    },
  );

  const activeTabOption = tabs.find((tab) => tab.value === activeTab);
  const activeLabel = activeTabOption?.label ?? placeholder;
  const ActiveIcon = activeTabOption?.icon;

  const handleClick = () => {
    if (!disabled) {
      toggleOpen();
    }
  };

  const handleTabSelect = (value: T) => {
    onTabChange(value);
    close();
  };

  return (
    <div className={styles.container}>
      <div
        className={clsx(styles.trigger, {
          [styles.disabled]: disabled,
          [styles.open]: open,
        })}
        onClick={handleClick}
        ref={refTriggerCallback}
      >
        {showTabIcon && ActiveIcon && (
          <ActiveIcon size={triggerIconSize} color="currentColor" />
        )}
        {showLabel && <span className={styles.label}>{activeLabel}</span>}
        {!disabled && (
          <FaChevronDown
            size={12}
            color="currentColor"
            style={{
              transform: open ? "rotate(180deg)" : "rotate(0)",
              transition: "transform 0.2s ease",
            }}
          />
        )}
      </div>

      {!disabled &&
        ReactDOM.createPortal(
          <AnimatePresence>
            {open && (
              <motion.div
                ref={dropdownRef}
                className={clsx(styles.dropdown, styles[variant])}
                style={{
                  top: position.top,
                  left: position.left,
                  minWidth: position.width,
                  maxWidth: dropdownMaxWidth,
                  maxHeight: maxHeight ?? undefined,
                  position: "fixed",
                  zIndex: dropdownZIndex,
                }}
                initial={{
                  opacity: 0,
                  y: -10,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                exit={{
                  opacity: 0,
                  y: -10,
                }}
                transition={{
                  duration: 0.15,
                }}
              >
                {tabs.map((tab) => {
                  const isActive = tab.value === activeTab;
                  return (
                    <div
                      key={tab.value}
                      className={clsx(styles.option, {
                        [styles.active]: isActive,
                      })}
                      onClick={() => handleTabSelect(tab.value)}
                    >
                      {tab.icon && (
                        <tab.icon
                          size={dropdownIconSize}
                          color="currentColor"
                        />
                      )}
                      <span className={styles.optionLabel}>{tab.label}</span>
                      {isActive && (
                        <FaCheck
                          size={14}
                          color="currentColor"
                          className={styles.checkIcon}
                        />
                      )}
                    </div>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </div>
  );
};

export default TabNavigationDropdown;
