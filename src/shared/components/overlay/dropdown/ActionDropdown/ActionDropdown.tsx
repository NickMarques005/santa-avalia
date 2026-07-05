import { useCallback, useRef, useState } from "react";
import ReactDOM from "react-dom";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
import styles from "./ActionDropdown.module.scss";
import buttonStyles from "@/shared/components/controls/toggle/button/Button/Button.module.scss";
import { motion, AnimatePresence } from "framer-motion";
import { useClickOutsideComponent } from "@/shared/hooks/ui/useClickOutsideComponent";
import { useSelectDropdown } from "../SelectDropdown/hooks/useSelectDropdown";
import {  ActionDropdownProps } from "./types";
import { useDropdownPosition } from "@/shared/hooks/ui/dropdown/useDropdownPosition";
import ActionDropdownSubmenu from "./components/ActionDropdownSubmenu";
import clsx from "clsx";
import { LuChevronRight, LuEllipsisVertical } from "react-icons/lu";
import { TbChevronDown } from "react-icons/tb";
import { useDropdownLayer } from "@/app/contexts/local/ui/DropdownLayerContext";
import { ButtonSize } from "@/shared/types/components/toggle.types";

const BUTTON_SIZE_HEIGHT: Record<ButtonSize, string> = {
  xs: "28px",
  sm: "32px",
  md: "40px",
  lg: "42px"
};

const BUTTON_SIZE_ICON_SIZE: Record<ButtonSize, number> = {
  xs: 14,
  sm: 16,
  md: 18,
  lg: 20
};

const ActionDropdown = <T extends string = string>({
  label,
  icon: Icon,
  iconSize,
  iconOnly = false,
  size = "md",
  buttonSize = "md",
  actions,
  onSelect,
  toggleDropdownStyle,
  toggleDropdownClassName,
  containerDropdownStyle,
  dropdownMaxWidth = 250,
  buttonVariant = "outline",
  buttonScheme = "neutral",
  dropdownVariant = "light",
  ariaLabel,
  showChevron = true,
  radius = "pill",
  disabled = false,
  header,
  iconStyle = "flat",
}: ActionDropdownProps<T>) => {
  const { open, toggleOpen, close, containerRef } = useSelectDropdown();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [activeSubmenu, setActiveSubmenu] = useState<T | null>(null);
  const [hoverTimeout, setHoverTimeout] = useState<ReturnType<
    typeof setTimeout
  > | null>(null);
  const { zIndex: dropdownZIndex } = useDropdownLayer();

  const submenuParentRefs = useRef<Map<T, HTMLDivElement>>(new Map());

  const resolvedIconSize = iconSize ?? BUTTON_SIZE_ICON_SIZE[buttonSize];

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
    { margin: 8, maxWidth: dropdownMaxWidth, matchTriggerWidth: false },
  );

  const radiusClass = styles[radius];
  const computedAriaLabel =
    ariaLabel ?? (iconOnly ? (label ?? "Abrir menu") : undefined);
  const isIconOnly = iconOnly || !label;

  const radiusFallbackMap: Record<string, string> = {
    rounded: "8px",
    pill: "999px",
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
    ["--component-size" as string]: BUTTON_SIZE_HEIGHT[buttonSize],
  };

  const handleMouseEnter = (value: T, hasSubmenu: boolean) => {
    if (!hasSubmenu) {
      if (hoverTimeout) clearTimeout(hoverTimeout);
      setActiveSubmenu(null);
      return;
    }
    if (hoverTimeout) clearTimeout(hoverTimeout);
    const timeout = setTimeout(() => setActiveSubmenu(value), 500);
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

  const hasAnyDescription = actions.some((a) => !!a.description);

  const chevron = showChevron ? (
    <TbChevronDown
      size={resolvedIconSize}
      color="currentColor"
      style={{
        marginLeft: isIconOnly ? 2 : 4,
        flexShrink: 0,
        transform: open ? "rotate(180deg)" : "rotate(0deg)",
        transition: "transform 0.16s ease",
      }}
    />
  ) : null;

  const toggleLayoutClass = isIconOnly
    ? showChevron
      ? styles.toggleIconOnlyWithChevron
      : styles.toggleIconOnly
    : undefined;

  return (
    <div
      className={styles.actionDropdownContainer}
      style={containerDropdownStyle}
    >
      <button
        className={clsx(
          styles.toggleButton,
          buttonStyles[`scheme-${buttonScheme}`],
          buttonStyles[`variant-${buttonVariant}`],
          styles[`buttonSize-${buttonSize}`],
          radiusClass,
          toggleLayoutClass,
          toggleDropdownClassName
        )}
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
        {Icon && <Icon size={resolvedIconSize} color="currentColor" />}
        {!Icon && isIconOnly && !showChevron && (
          <LuEllipsisVertical size={resolvedIconSize} color="currentColor" />
        )}
        {!Icon && isIconOnly && showChevron && (
          <LuEllipsisVertical size={resolvedIconSize} color="currentColor" />
        )}
        {!isIconOnly && label && (
          <span className={styles.toggleLabel}>{label}</span>
        )}
        {chevron}
      </button>

      {ReactDOM.createPortal(
        <AnimatePresence>
          {open && (
            <motion.div
              ref={dropdownRef}
              className={clsx(
                styles.dropdown,
                styles[`dropdown-${dropdownVariant}`],
              )}
              style={{
                top: position.top,
                left: position.left,
                minWidth: hasAnyDescription ? 220 : position.width,
                maxWidth: dropdownMaxWidth,
                maxHeight: maxHeight,
                overflowY: maxHeight ? "auto" : "visible",
                position: "fixed",
                zIndex: dropdownZIndex,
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
                  const variantOptionClass =
                    styles[`option_${action.variant || "default"}`];

                  return (
                    <div key={String(action.value)}>
                      <div
                        ref={(el) => {
                          if (el)
                            submenuParentRefs.current.set(action.value, el);
                        }}
                        className={clsx(
                          styles.dropdownOption,
                          styles[size],
                          variantOptionClass,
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
                        {ActionIcon && iconStyle === "wrapped" && (
                          <div className={styles.optionIconWrap}>
                            <ActionIcon size={18} color="currentColor" />
                          </div>
                        )}
                        {ActionIcon && iconStyle === "flat" && (
                          <ActionIcon size={20} color="currentColor" />
                        )}

                        <div className={styles.optionContent}>
                          <span className={styles.optionLabel}>
                            {action.label}
                          </span>
                          {action.description && (
                            <span className={styles.optionDescription}>
                              {action.description}
                            </span>
                          )}
                        </div>

                        {hasSubmenu && (
                          <LuChevronRight
                            size={16}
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
