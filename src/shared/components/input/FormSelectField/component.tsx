import { FC } from "react";
import styles from "./FormSelectField.module.scss";
import clsx from "clsx";
import { FormSelectFieldProps } from "./types";
import { motion, AnimatePresence } from "framer-motion";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";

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
  const { isBetween } = useResponsive();
  const isMobile = isBetween("mobileSmall", "tablet");

  return (
    <div
      className={clsx(
        styles.container,
        styles[`theme-${theme}`],
        styles[`variant-${variant}`],
        disabled && styles.disabled
      )}
      style={maxWidth ? { maxWidth } : undefined}
    >
      {showTitle && title && (
        <label htmlFor={id} className={clsx(styles.title, styles[titleColor])}>
          {title}
        </label>
      )}

      <div className={styles.selectWrapper}>
        <select
          id={id}
          value={value}
          onChange={onChange}
          disabled={disabled}
          className={styles.select}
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

        <AnimatePresence>
          {!isMobile && errorMessage && (
            <motion.div
              className={clsx(
                styles.errorBalloon,
                styles[errorMessageColor],
                styles[errorMessagePosition]
              )}
              initial={{ opacity: 0, scale: 0.8, x: errorMessagePosition === "right" ? 10 : -10 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0.8, x: errorMessagePosition === "right" ? 10 : -10 }}
              transition={{ duration: 0.2 }}
            >
              <span className={styles.balloonText}>{errorMessage}</span>
              <span
                className={clsx(styles.balloonArrow, styles[errorMessagePosition])}
              ></span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {isMobile && errorMessage && (
        <span className={clsx(styles.errorMessage, styles[errorMessageColor])}>
          {errorMessage}
        </span>
      )}
    </div>
  );
};

export default FormSelectField;
