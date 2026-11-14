import React, { useCallback } from "react";
import ReactDOM from "react-dom";
import clsx from "clsx";
import styles from "./SelectDropdown.module.scss";
import { SelectDropdownProps } from "./types";
import { motion, AnimatePresence } from "framer-motion";
import { useSelectDropdown } from "./hooks/useSelectDropdown";
import { useClickOutsideComponent } from "@/shared/hooks/ui/useClickOutsideComponent";
import { useDropdownPosition } from "@/shared/hooks/ui/dropdown/useDropdownPosition";
import { useOverlayLayer } from "@/app/contexts/local/ui/OverlayLayerContext";
import BaseDivider from "../../../primitives/divider/BaseDivider";
import ResourceStatusBadge from "../../../primitives/badge/ResourceStatusBadge";
import { LuChevronDown } from "react-icons/lu";
import { CONTROL_ICON_SIZE } from "@/shared/constants/controls/control-size.constants";

const SelectDropdown = <T extends string = string>({
  options,
  selected,
  onChange,
  placeholder = "Selecionar...",
  toggleDropdownStyle,
  containerDropdownStyle,
  dropdownMaxWidth = 250,
  icon,
  selectedIcon,
  showHeader = false,
  title,
  titleIcon,
  labelText,
  variant = "red",
  radius = "pill",
  size = "md",
  disabled: disabledProp = false,
  readOnly = false,
  dropdownClassName,
  dropdownOptionClassName,
  dropdownOptionActiveClassName,
  containerClassName,
  showClearOption = false,
  clearOptionLabel = "Limpar seleção",
}: SelectDropdownProps<T>) => {
  // readOnly trava igual ao disabled, só não esmaece.
  const disabled = disabledProp || readOnly;
  const handleChange = onChange as ((value: T | undefined) => void) | undefined;

  const { open, toggleOpen, close, containerRef } = useSelectDropdown();
  const { zIndex: dropdownZIndex } = useOverlayLayer();

  const refTriggerCallback = useCallback(
    (node: HTMLButtonElement | HTMLDivElement | null) => {
      containerRef.current = node;
    },
    [containerRef],
  );

  const dropdownRef = React.useRef<HTMLDivElement>(null);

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
      matchTriggerWidth: false,
    },
  );

  const selectedOption = options.find((opt) => opt.value === selected);
  const selectedLabel = selectedOption?.label ?? placeholder;
  const TriggerIcon = selectedOption?.icon || selectedIcon || icon;
  const TitleIcon = titleIcon;
  const iconSize = CONTROL_ICON_SIZE[size];

  const isCleared = selected === undefined || selected === null;

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!disabled) toggleOpen();
  };

  const handleClear = () => {
    handleChange?.(undefined);
    close();
  };

  const handleSelect = (value: T) => {
    handleChange?.(value);
    close();
  };

  return (
    <div
      className={clsx(styles.selectDropdownContainer, containerClassName)}
      style={containerDropdownStyle}
    >
      {labelText && <div className={styles.labelContainer}>{labelText}</div>}

      <div
        className={clsx(
          styles.container,
          styles[radius],
          styles[size],
          disabledProp && styles.disabled,
          readOnly && styles.readOnly,
        )}
        onClick={handleClick}
        ref={refTriggerCallback}
        style={toggleDropdownStyle}
        role="combobox"
        aria-expanded={open}
        aria-haspopup="listbox"
        tabIndex={disabled ? -1 : 0}
        onKeyDown={(e) => {
          if (!disabled && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            toggleOpen();
          }
        }}
      >
        {TriggerIcon && (
          <TriggerIcon
            size={iconSize}
            color={disabledProp ? "#9ca3af" : "#6b7280"}
          />
        )}
        <span className={styles.label}>{selectedLabel}</span>
        {!disabled && (
          <LuChevronDown
            size={iconSize - 2}
            style={{
              transform: open ? "rotate(180deg)" : "rotate(0deg)",
              transition: "transform 0.2s ease",
              flexShrink: 0,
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
                className={clsx(
                  styles.dropdown,
                  dropdownClassName,
                  styles[variant],
                )}
                style={{
                  top: position.top,
                  left: position.left,
                  minWidth: position.width,
                  maxWidth: dropdownMaxWidth,
                  maxHeight: maxHeight ?? undefined,
                  position: "fixed",
                  zIndex: dropdownZIndex,
                  overflow: maxHeight ? "auto" : undefined,
                }}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.14 }}
                role="listbox"
              >
                {showHeader && (
                  <div className={styles.dropdownHeader}>
                    {TitleIcon && <TitleIcon size={16} color="#9ca3af" />}
                    <span className={styles.dropdownTitle}>{title}</span>
                  </div>
                )}

                {showClearOption && (
                  <React.Fragment>
                    <div
                      className={clsx(
                        styles.option,
                        styles.clearOption,
                        isCleared && styles.clearOptionActive,
                      )}
                      onClick={handleClear}
                      role="option"
                      aria-selected={isCleared}
                    >
                      {clearOptionLabel}
                    </div>
                    <BaseDivider
                      margin="0.25rem 0"
                      color="#e5e5e5"
                      thickness="1px"
                    />
                  </React.Fragment>
                )}

                {options.map((option, index) => (
                  <React.Fragment key={String(option.value)}>
                    <div
                      className={clsx(
                        styles.option,
                        dropdownOptionClassName,
                        selected === option.value && styles.active,
                        selected === option.value &&
                          dropdownOptionActiveClassName,
                      )}
                      onClick={() => handleSelect(option.value)}
                      role="option"
                      aria-selected={selected === option.value}
                    >
                      {option.icon && (
                        <option.icon
                          size={15}
                          color="currentColor"
                          style={{ marginRight: 8 }}
                        />
                      )}
                      <div className={styles.optionContent}>
                        <span className={styles.optionLabelRow}>
                          <span className={styles.optionLabel}>
                            {option.label}
                          </span>
                          {option.badge && (
                            <ResourceStatusBadge
                              label={option.badge.label}
                              tone={option.badge.tone}
                              size="sm"
                              className={styles.optionBadge}
                            />
                          )}
                        </span>
                        {option.description && (
                          <span className={styles.optionDescription}>
                            {option.description}
                          </span>
                        )}
                      </div>
                    </div>

                    {option.hasBottomDivider && index < options.length - 1 && (
                      <BaseDivider
                        margin="0.25rem 0"
                        color="#e5e5e5"
                        thickness="1px"
                      />
                    )}
                  </React.Fragment>
                ))}
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </div>
  );
};

export default SelectDropdown;
