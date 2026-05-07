import { useCallback, useRef, useState } from "react";
import ReactDOM from "react-dom";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
import styles from "./ActionDropdown.module.scss";
import { motion, AnimatePresence } from "framer-motion";
import { useClickOutsideComponent } from "@/shared/hooks/ui/useClickOutsideComponent";
import { useSelectDropdown } from "../SelectDropdown/hooks/useSelectDropdown";
import { ActionDropdownProps } from "./types";
import { useDropdownPosition } from "@/shared/hooks/ui/dropdown/useDropdownPosition";
import ActionDropdownSubmenu from "./components/ActionDropdownSubmenu";
import clsx from "clsx";
import { LuChevronRight, LuEllipsisVertical } from "react-icons/lu";
import { TbChevronDown } from "react-icons/tb";

const ActionDropdown = <T extends string = string>({
  label,
  icon: Icon,
  iconSize = 18,
  actions,
  onSelect,
  toggleDropdownStyle,
  containerDropdownStyle,
  dropdownMaxWidth = 250,
  variant = "filled-label-light",
  ariaLabel,
  showChevron = true,
  radius = "pill",
  disabled = false,
  header,
}: ActionDropdownProps<T>) => {
  const { open, toggleOpen, close, containerRef } = useSelectDropdown();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [activeSubmenu, setActiveSubmenu] = useState<T | null>(null);
  const [hoverTimeout, setHoverTimeout] = useState<ReturnType<
    typeof setTimeout
  > | null>(null);

  const submenuParentRefs = useRef<Map<T, HTMLDivElement>>(new Map());
  const refDropdownCallback = useCallback(
    (node: HTMLButtonElement | HTMLDivElement | null) => {
      containerRef.current = node;
    },
    [containerRef],
  );

  useClickOutsideComponent({
    componentRef: dropdownRef,
    triggerRef: containerRef,
    onClickOutside: () => {
      close();
      setActiveSubmenu(null);
    },
    additionalRefsMap: submenuParentRefs,
  });

  const { position, maxHeight } = useDropdownPosition(
    containerRef,
    dropdownRef,
    open,
    {
      margin: 8,
      maxWidth: dropdownMaxWidth,
      matchTriggerWidth: false,
    },
  );

  const isIconOnly = variant.startsWith("toggle-icon");
  const computedAriaLabel =
    ariaLabel ?? (isIconOnly ? (label ?? "Abrir menu") : (label ?? "Ações"));
  const radiusClass = styles[radius];
  const toggleClass = clsx(
    styles.toggleButton,
    isIconOnly && styles.toggleIconOnly,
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

  const handleMouseEnter = (value: T, hasSubmenu: boolean) => {
    if (!hasSubmenu) {
      if (hoverTimeout) clearTimeout(hoverTimeout);
      setActiveSubmenu(null);
      return;
    }
    if (hoverTimeout) clearTimeout(hoverTimeout);
    const timeout = setTimeout(() => {
      setActiveSubmenu(value);
    }, 500);
    setHoverTimeout(timeout);
  };

  const handleMouseLeave = () => {
    if (hoverTimeout) {
      clearTimeout(hoverTimeout);
      setHoverTimeout(null);
    }
  };

  const handleClick = (action: (typeof actions)[0]) => {
    if (action.disabled) return;
    const hasSubmenu = action.submenu && action.submenu.length > 0;
    if (hasSubmenu) {
      setActiveSubmenu(activeSubmenu === action.value ? null : action.value);
    } else {
      onSelect(action.value);
      close();
      setActiveSubmenu(null);
    }
  };

  return (
    <div
      className={styles.actionDropdownContainer}
      style={containerDropdownStyle}
    >
      <button
        className={toggleClass}
        onClick={(e) => {
          e.stopPropagation();
          toggleOpen();
        }}
        ref={refDropdownCallback}
        style={toggleStyle}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={computedAriaLabel}
        title={computedAriaLabel}
        disabled={disabled}
      >
        {isIconOnly ? (
          <>
            {Icon && <Icon size={iconSize} color="currentColor" />}
            {!Icon && (
              <LuEllipsisVertical size={iconSize} color="currentColor" />
            )}
          </>
        ) : (
          <>
            {Icon && <Icon size={iconSize} color="currentColor" />}
            <span className={styles.toggleLabel}>{label}</span>
            {showChevron && (
              <TbChevronDown
                size={iconSize}
                color="currentColor"
                style={{
                  marginLeft: 8,
                  transform: open ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 0.16s ease",
                }}
              />
            )}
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
                maxHeight: maxHeight,
                overflowY: maxHeight ? "auto" : "visible",
                position: "fixed",
              }}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.14 }}
              role="menu"
            >
              {header && (
                <>
                  <div className={styles.dropdownHeader}>{header}</div>
                  <BaseDivider margin="0" color="#e5e7eb" thickness="1px" />
                </>
              )}

              <div className={styles.dropdownOptions}>
                {actions.map((action, index) => {
                  const hasSubmenu =
                    (action.submenu && action.submenu.length > 0) || false;
                  const ActionIcon = action.icon;

                  return (
                    <div key={String(action.value)}>
                      <div
                        ref={(el) => {
                          if (el)
                            submenuParentRefs.current.set(action.value, el);
                        }}
                        className={clsx(
                          styles.dropdownOption,
                          styles[`option_${action.variant || "default"}`],
                          action.disabled && styles.disabled,
                          hasSubmenu && styles.hasSubmenu,
                        )}
                        onClick={() => handleClick(action)}
                        onMouseEnter={() =>
                          handleMouseEnter(action.value, hasSubmenu)
                        }
                        onMouseLeave={handleMouseLeave}
                        role="menuitem"
                        tabIndex={action.disabled ? -1 : 0}
                        aria-haspopup={hasSubmenu ? "menu" : undefined}
                        aria-expanded={
                          hasSubmenu && activeSubmenu === action.value
                        }
                        onKeyDown={(e) => {
                          if (
                            !action.disabled &&
                            (e.key === "Enter" || e.key === " ")
                          ) {
                            e.preventDefault();
                            handleClick(action);
                          }
                        }}
                      >
                        {ActionIcon && (
                          <ActionIcon
                            size={20}
                            color="currentColor"
                            style={{ marginRight: 8 }}
                          />
                        )}
                        <span className={styles.optionLabel}>
                          {action.label}
                        </span>
                        {hasSubmenu && (
                          <LuChevronRight
                            size={20}
                            color="currentColor"
                            className={styles.submenuIndicator}
                          />
                        )}
                      </div>

                      {hasSubmenu && activeSubmenu === action.value && (
                        <ActionDropdownSubmenu
                          options={action.submenu!}
                          onSelect={(value) => {
                            onSelect(value);
                            setActiveSubmenu(null);
                            close();
                          }}
                          parentRef={{
                            current:
                              submenuParentRefs.current.get(action.value) ||
                              null,
                          }}
                          onClose={() => {
                            setActiveSubmenu(null);
                            close();
                          }}
                        />
                      )}

                      {action.hasBottomDivider &&
                        index < actions.length - 1 && (
                          <BaseDivider
                            margin="0.25rem 0"
                            color="#e5e5e5"
                            thickness="1px"
                          />
                        )}
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </div>
  );
};

export default ActionDropdown;
