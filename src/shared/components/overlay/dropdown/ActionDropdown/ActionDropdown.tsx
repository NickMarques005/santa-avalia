import { useCallback, useEffect, useRef, useState } from "react";
import ReactDOM from "react-dom";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
import styles from "./ActionDropdown.module.scss";
import buttonStyles from "@/shared/components/controls/toggle/button/Button/Button.module.scss";
import { motion, AnimatePresence } from "framer-motion";
import { useClickOutsideComponent } from "@/shared/hooks/ui/useClickOutsideComponent";
import { useSelectDropdown } from "../SelectDropdown/hooks/useSelectDropdown";
import { ActionDropdownProps } from "./types";
import { useDropdownPosition } from "@/shared/hooks/ui/dropdown/useDropdownPosition";
import ActionDropdownSubmenu from "./components/ActionDropdownSubmenu";
import clsx from "clsx";
import { LuChevronLeft, LuChevronRight, LuEllipsisVertical } from "react-icons/lu";
import { TbChevronDown } from "react-icons/tb";
import { useOverlayLayer } from "@/app/contexts/local/ui/OverlayLayerContext";
import {
  CONTROL_CIRCLE_SIZE_VAR,
  CONTROL_HEIGHT,
  CONTROL_ICON_SIZE,
} from "@/shared/constants/controls/control-size.constants";

const ActionDropdown = <T extends string = string>({
  label,
  icon: Icon,
  iconSize,
  iconOnly = false,
  size = "md",
  buttonSize = "md",
  actions,
  onSelect,
  onOpenChange,
  toggleDropdownStyle,
  toggleDropdownClassName,
  containerDropdownStyle,
  dropdownMaxWidth = 250,
  buttonVariant = "outline",
  buttonScheme = "neutral",
  dropdownVariant = "light",
  ariaLabel,
  title,
  showChevron = true,
  radius = "pill",
  disabled = false,
  header,
  iconStyle = "flat",
}: ActionDropdownProps<T>) => {
  const { open, toggleOpen, close, containerRef } = useSelectDropdown();
  const dropdownRef = useRef<HTMLDivElement>(null);
  const [activeSubmenu, setActiveSubmenu] = useState<T | null>(null);
  // Só conhecido depois que o submenu monta e mede o espaço disponível
  // (`ActionDropdownSubmenu` -> `useSubmenuPosition`) — decide se o chevron
  // indicador é renderizado à esquerda ou à direita da opção.
  const [activeSubmenuOpenLeft, setActiveSubmenuOpenLeft] = useState(false);
  const [hoverTimeout, setHoverTimeout] = useState<ReturnType<
    typeof setTimeout
  > | null>(null);
  const { zIndex: dropdownZIndex } = useOverlayLayer();

  const submenuParentRefs = useRef<Map<T, HTMLDivElement>>(new Map());
  const submenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    onOpenChange?.(open);
  }, [open, onOpenChange]);

  const resolvedIconSize = iconSize ?? CONTROL_ICON_SIZE[buttonSize];
  const refDropdownCallback = useCallback(
    (node: HTMLButtonElement | HTMLDivElement | null) => {
      containerRef.current = node;
    },
    [containerRef],
  );

  const closeActiveSubmenu = useCallback(() => {
    setActiveSubmenu(null);
    setActiveSubmenuOpenLeft(false);
  }, []);

  useClickOutsideComponent({
    componentRef: dropdownRef,
    triggerRef: containerRef,
    onClickOutside: () => {
      close();
      closeActiveSubmenu();
    },
    additionalRefs: [submenuRef],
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
  [CONTROL_CIRCLE_SIZE_VAR]: CONTROL_HEIGHT[buttonSize],
};

  const handleMouseEnter = (value: T, hasSubmenu: boolean) => {
    if (!hasSubmenu) {
      if (hoverTimeout) clearTimeout(hoverTimeout);
      closeActiveSubmenu();
      return;
    }
    if (hoverTimeout) clearTimeout(hoverTimeout);
    const timeout = setTimeout(() => {
      setActiveSubmenuOpenLeft(false);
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
      if (activeSubmenu === action.value) {
        closeActiveSubmenu();
      } else {
        setActiveSubmenuOpenLeft(false);
        setActiveSubmenu(action.value);
      }
    } else {
      action.onClick?.();
      onSelect?.(action.value);
      close();
      closeActiveSubmenu();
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
          toggleDropdownClassName,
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
        title={title ?? computedAriaLabel}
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
                width: "max-content",
                minWidth: hasAnyDescription ? 220 : undefined,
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
              // o painel é portal: sem isto o clique borbulha (React) até o card/link que envolve o gatilho
              onClick={(e) => e.stopPropagation()}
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
                  const isActiveSubmenuOpenLeft =
                    hasSubmenu &&
                    activeSubmenu === action.value &&
                    activeSubmenuOpenLeft;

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
                          hasSubmenu &&
                            (isActiveSubmenuOpenLeft
                              ? styles.hasSubmenuLeft
                              : styles.hasSubmenu),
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

                        {hasSubmenu &&
                          (isActiveSubmenuOpenLeft ? (
                            <LuChevronLeft
                              size={16}
                              color="currentColor"
                              className={styles.submenuIndicatorLeft}
                            />
                          ) : (
                            <LuChevronRight
                              size={16}
                              color="currentColor"
                              className={styles.submenuIndicator}
                            />
                          ))}
                      </div>

                      {hasSubmenu && activeSubmenu === action.value && (
                        <ActionDropdownSubmenu
                          ref={submenuRef}
                          options={action.submenu!}
                          onSelect={(value) => {
                            action.submenu?.find((o) => o.value === value)?.onClick?.();
                            onSelect?.(value);
                            closeActiveSubmenu();
                            close();
                          }}
                          parentRef={{
                            current:
                              submenuParentRefs.current.get(action.value) ||
                              null,
                          }}
                          onClose={() => {
                            closeActiveSubmenu();
                            close();
                          }}
                          onPositionChange={setActiveSubmenuOpenLeft}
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
