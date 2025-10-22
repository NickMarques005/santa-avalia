import { FormInputFieldProps } from "./types";
import styles from "./FormInputField.module.scss";
import BaseInputField from "../BaseInputField";
import clsx from "clsx";
import { motion, AnimatePresence } from "framer-motion";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";

const FormInputField: React.FC<FormInputFieldProps> = ({
  id,
  type = "text",
  errorMessage,
  errorMessageColor = "default",
  errorMessagePosition = "right",
  variant = "default",
  theme = "default",
  showTitle = false,
  titleColor = "default",
  title,
  maxWidth,
  disabled,
  className,
  ...props
}) => {
  const { isBetween } = useResponsive();
  const isMobile = isBetween("mobileSmall", "tablet");

  return (
    <div
      className={clsx(
        styles.container,
        theme && styles[`theme-${theme}`],
        variant && styles[`variant-${variant}`],
        disabled && styles.disabled,
        className
      )}
      style={maxWidth ? { maxWidth } : undefined}
    >
      {showTitle && title && (
        <label htmlFor={id} className={clsx(styles.title, styles[titleColor])}>
          {title}
        </label>
      )}

      <div className={styles.inputWrapper}>
        <BaseInputField
          id={id}
          type={type}
          disabled={disabled}
          {...props}
        />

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
              <span className={clsx(styles.balloonArrow, styles[errorMessagePosition])}></span>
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

export default FormInputField;