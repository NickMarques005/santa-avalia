import { FC, useCallback, useRef } from "react";
import ReactDOM from "react-dom";
import styles from "./FormSelectField.module.scss";
import clsx from "clsx";
import { FormSelectFieldProps } from "./types";
import { motion, AnimatePresence } from "framer-motion";
import { LuChevronDown } from "react-icons/lu";
import { useClickOutsideComponent } from "@/shared/hooks/ui/useClickOutsideComponent";
import { useDropdownPosition } from "@/shared/hooks/ui/dropdown/useDropdownPosition";
import { Z_INDEX } from "@/shared/styles/utils/z-index";
import { useSelectDropdown } from "@/shared/components/overlay/dropdown/SelectDropdown/hooks/useSelectDropdown";

const FormSelectField: FC<FormSelectFieldProps> = ({
  id,
  value,
  onChange,
  options,
  placeholder = "Selecione...",
  errorMessage,
  errorMessagePosition = "right",
  errorMessageColor = "default",
  disabled,
  theme = "default",
  variant = "default",
  showTitle = false,
  title,
  titleColor = "default",
  maxWidth,
}) => {
  const { open, toggleOpen, close } = useSelectDropdown();

  const triggerRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const refTriggerCallback = useCallback((node: HTMLDivElement | null) => {
    (triggerRef as React.MutableRefObject<HTMLDivElement | null>).current =
      node;
  }, []);

  useClickOutsideComponent({
    componentRef: dropdownRef,
    onClickOutside: close,
    triggerRef,
  });

  const { position, maxHeight } = useDropdownPosition(
    triggerRef,
    dropdownRef,
    open,
    8,
    {
      preferredPlacement: "bottom",
      maxWidth: 400,
      matchTriggerWidth: true,
    },
  );

  const selectedOption = options.find((opt) => opt.value === value);
  const selectedLabel = selectedOption?.label ?? placeholder;
  const isPlaceholder = !selectedOption;

  const handleSelect = (optValue: string) => {
    // Simulate a synthetic change event to match the ChangeEventHandler<HTMLSelectElement> signature
    onChange({
      target: { value: optValue } as HTMLSelectElement,
    } as React.ChangeEvent<HTMLSelectElement>);
    close();
  };

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!disabled) toggleOpen();
  };

  return (
    <div
      className={clsx(
        styles.container,
        styles[`theme-${theme}`],
        styles[`variant-${variant}`],
        disabled && styles.disabled,
      )}
      style={maxWidth ? { maxWidth } : undefined}
    >
      {showTitle && title && (
        <label htmlFor={id} className={clsx(styles.title, styles[titleColor])}>
          {title}
        </label>
      )}

      <div className={styles.selectWrapper}>
        {/* Hidden native select for form compatibility / accessibility */}
        <select
          id={id}
          value={value}
          onChange={onChange}
          disabled={disabled}
          aria-hidden="true"
          tabIndex={-1}
          className={styles.nativeSelect}
        >
          <option value="" disabled hidden>
            {placeholder}
          </option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        {/* Custom trigger */}
        <div
          ref={refTriggerCallback}
          className={clsx(
            styles.trigger,
            open && styles.triggerOpen,
            disabled && styles.triggerDisabled,
            isPlaceholder && styles.triggerPlaceholder,
            errorMessage && styles.triggerError,
          )}
          onClick={handleClick}
          role="combobox"
          aria-expanded={open}
          aria-haspopup="listbox"
          aria-controls={`${id}-listbox`}
          tabIndex={disabled ? -1 : 0}
          onKeyDown={(e) => {
            if (!disabled && (e.key === "Enter" || e.key === " ")) {
              e.preventDefault();
              toggleOpen();
            }
            if (e.key === "Escape") close();
          }}
        >
          <span className={styles.triggerLabel}>{selectedLabel}</span>
          <LuChevronDown
            size={14}
            className={clsx(styles.chevron, open && styles.chevronOpen)}
          />
        </div>

        {/* Portal dropdown */}
        {!disabled &&
          ReactDOM.createPortal(
            <AnimatePresence>
              {open && (
                <motion.div
                  ref={dropdownRef}
                  id={`${id}-listbox`}
                  className={styles.dropdown}
                  style={{
                    top: position.top,
                    left: position.left,
                    width: position.width,
                    maxHeight: maxHeight ?? undefined,
                    position: "fixed",
                    zIndex: Z_INDEX.dropdown,
                    overflow: maxHeight ? "auto" : undefined,
                  }}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.14 }}
                  role="listbox"
                >
                  {options.map((opt) => (
                    <div
                      key={opt.value}
                      className={clsx(
                        styles.option,
                        value === opt.value && styles.optionActive,
                      )}
                      onClick={() => handleSelect(opt.value)}
                      role="option"
                      aria-selected={value === opt.value}
                    >
                      {opt.label}
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>,
            document.body,
          )}

        {/* Error balloon (desktop) */}
        <AnimatePresence>
          {errorMessage && (
            <motion.div
              className={clsx(
                styles.errorBalloon,
                styles[errorMessageColor],
                styles[errorMessagePosition],
              )}
              initial={{
                opacity: 0,
                scale: 0.8,
                x: errorMessagePosition === "right" ? 10 : -10,
              }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{
                opacity: 0,
                scale: 0.8,
                x: errorMessagePosition === "right" ? 10 : -10,
              }}
              transition={{ duration: 0.2 }}
            >
              <span className={styles.balloonText}>{errorMessage}</span>
              <span
                className={clsx(
                  styles.balloonArrow,
                  styles[errorMessagePosition],
                )}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default FormSelectField;
