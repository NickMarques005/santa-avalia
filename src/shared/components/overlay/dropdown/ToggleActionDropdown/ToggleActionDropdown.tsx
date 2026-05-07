import { useCallback, useRef } from "react";
import ReactDOM from "react-dom";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
import styles from "./ToggleActionDropdown.module.scss";
import { motion, AnimatePresence } from "framer-motion";
import { useClickOutsideComponent } from "@/shared/hooks/ui/useClickOutsideComponent";
import { useSelectDropdown } from "../SelectDropdown/hooks/useSelectDropdown";
import { ToggleActionDropdownProps } from "./types";
import { useDropdownPosition } from "@/shared/hooks/ui/dropdown/useDropdownPosition";
import clsx from "clsx";
import { LuCheck, LuEllipsisVertical } from "react-icons/lu";

const ToggleActionDropdown = <T extends string = string>({
  icon: Icon = LuEllipsisVertical,
  iconSize = 18,
  actions,
  activeActions = [],
  onToggle,
  toggleDropdownStyle,
  containerDropdownStyle,
  dropdownClassName,
  dropdownOptionClassName,
  dropdownOptionActiveClassName,
  containerClassName,
  dropdownMaxWidth = 280,
  variant = "toggle-icon-light",
  ariaLabel = "Mais opções",
  radius = "rounded",
}: ToggleActionDropdownProps<T>) => {
  const { open, toggleOpen, close, containerRef } = useSelectDropdown();
  const dropdownRef = useRef<HTMLDivElement>(null);

  const refDropdownCallback = useCallback(
    (node: HTMLButtonElement | HTMLDivElement | null) => {
      containerRef.current = node;
    },
    [containerRef],
  );

  useClickOutsideComponent({
    componentRef: dropdownRef,
    onClickOutside: close,
    triggerRef: containerRef,
  });

  const { position } = useDropdownPosition(containerRef, dropdownRef, open, 8);
  const radiusClass = styles[radius];

  const toggleClass = clsx(
    styles.toggleButton,
    styles.toggleIconOnly,
    styles[variant.replace(/-/g, "_")],
    radiusClass,
  );

  const radiusFallbackMap: Record<string, string> = {
    rounded: "8px",
    pill: "9999px",
    circle: "50%",
    square: "4px",
  };

  const toggleStyle: React.CSSProperties = {
    ...(toggleDropdownStyle || {}),
    ...(radiusClass
      ? {}
      : {
          borderRadius: radiusFallbackMap[radius] ?? radiusFallbackMap.rounded,
        }),
  };

  const handleToggle = (value: T) => {
    onToggle(value);
    // Não fecha o dropdown para permitir múltiplas seleções
  };

  return (
    <div
      className={clsx(styles.toggleActionDropdownContainer, containerClassName)}
      style={containerDropdownStyle}
    >
      <button
        className={toggleClass}
        onClick={toggleOpen}
        ref={refDropdownCallback}
        style={toggleStyle}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={ariaLabel}
        title={ariaLabel}
      >
        {Icon && <Icon size={iconSize} color="currentColor" />}
      </button>

      {ReactDOM.createPortal(
        <AnimatePresence>
          {open && (
            <motion.div
              ref={dropdownRef}
              className={clsx(styles.dropdown, dropdownClassName)}
              style={{
                top: position.top,
                left: position.left,
                minWidth: position.width,
                maxWidth: dropdownMaxWidth,
                position: "fixed",
              }}
              initial={{
                opacity: 0,
                y: -8,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              exit={{
                opacity: 0,
                y: -8,
              }}
              transition={{
                duration: 0.14,
              }}
              role="menu"
            >
              {actions.map(
                (
                  {
                    label,
                    value,
                    icon: OptionIcon,
                    variant: optionVariant = "default",
                    hasBottomDivider,
                  },
                  index,
                ) => {
                  const isActive = activeActions.includes(value);
                  return (
                    <div key={String(value)}>
                      <div
                        className={clsx(
                          styles.dropdownOption,
                          dropdownOptionClassName,
                          styles[`option_${optionVariant}`],
                          {
                            [dropdownOptionActiveClassName || ""]: isActive,
                            [styles.active]: isActive,
                          },
                        )}
                        onClick={() => handleToggle(value)}
                        role="menuitemcheckbox"
                        aria-checked={isActive}
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            handleToggle(value);
                          }
                        }}
                        data-variant={optionVariant}
                        data-active={isActive}
                      >
                        <div className={styles.optionContent}>
                          {OptionIcon && (
                            <OptionIcon
                              size={18}
                              color="currentColor"
                              className={styles.optionIcon}
                            />
                          )}
                          <span className={styles.optionLabel}>{label}</span>
                        </div>
                        {isActive && (
                          <LuCheck
                            size={18}
                            color="currentColor"
                            className={styles.checkIcon}
                          />
                        )}
                      </div>
                      {hasBottomDivider && index < actions.length - 1 && (
                        <BaseDivider
                          margin="0.25rem 0"
                          color="#e5e5e5"
                          thickness="1px"
                        />
                      )}
                    </div>
                  );
                },
              )}
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </div>
  );
};

export default ToggleActionDropdown;
