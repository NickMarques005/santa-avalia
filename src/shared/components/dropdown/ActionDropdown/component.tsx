import { useCallback, useRef } from "react";
import ReactDOM from "react-dom";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import styles from "./ActionDropdown.module.scss";
import { motion, AnimatePresence } from "framer-motion";
import { useClickOutsideComponent } from "@/shared/hooks/ui/useClickOutsideComponent";
import { useSelectDropdown } from "../SelectDropdown/hooks/useSelectDropdown";
import { ActionDropdownProps } from "./types";
import { useDropdownPosition } from "@/shared/hooks/ui/dropdown/useDropdownPosition";

const ActionDropdown = <T extends string = string>({
  label,
  icon,
  iconSize = 16,
  actions,
  onSelect,
  toggleDropdownStyle,
  containerDropdownStyle,
  dropdownMaxWidth = 250,
  variant = "filled-label-light",
  ariaLabel,
}: ActionDropdownProps<T>) => {
  const { open, toggleOpen, close, containerRef } = useSelectDropdown();
  const dropdownRef = useRef<HTMLDivElement>(null);

  const refDropdownCallback = useCallback(
    (node: HTMLButtonElement | HTMLDivElement | null) => {
      containerRef.current = node;
    },
    [containerRef]
  );

  useClickOutsideComponent({ componentRef: dropdownRef, onClickOutside: close, triggerRef: containerRef });
  const { position } = useDropdownPosition(containerRef, dropdownRef, open, 8);

  const isIconOnly = variant.startsWith("toggle-icon");

  // Ensure ariaLabel present for icon-only variant
  const computedAriaLabel = ariaLabel ?? (isIconOnly ? label ?? "Abrir menu" : label ?? "Ações");

  const toggleClass = [
    styles.toggleButton,
    styles[variant.replace("-", "_")] /* transform to valid class name */,
  ].filter(Boolean).join(" ");

  return (
    <div className={styles.actionDropdownContainer} style={containerDropdownStyle}>
      <button
        className={toggleClass}
        onClick={toggleOpen}
        ref={refDropdownCallback}
        style={toggleDropdownStyle}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={computedAriaLabel}
        title={computedAriaLabel}
      >
        {isIconOnly ? (
          <BaseIcon name={icon ?? "LuEllipsisVertical"} size={iconSize} color="currentColor" />
        ) : (
          <>
            {icon && <BaseIcon name={icon} size={iconSize} color="currentColor" style={{ marginRight: 8 }} />}
            <span className={styles.toggleLabel}>{label}</span>
            <BaseIcon
              name="FaChevronDown"
              size={iconSize}
              color="currentColor"
              style={{
                marginLeft: 8,
                transform: open ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform 0.16s ease",
              }}
            />
          </>
        )}
      </button>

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
                position: "fixed",
              }}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.14 }}
              role="menu"
            >
              {actions.map(({ label: aLabel, value, iconName }) => (
                <div
                  key={String(value)}
                  className={styles.dropdownOption}
                  onClick={() => {
                    onSelect(value);
                    close();
                  }}
                  role="menuitem"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onSelect(value);
                      close();
                    }
                  }}
                >
                  {iconName && (
                    <BaseIcon name={iconName} size={iconSize} color="#6b7280" style={{ marginRight: 8 }} />
                  )}
                  {aLabel}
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

export default ActionDropdown;