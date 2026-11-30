import React, { useState } from "react";
import clsx from "clsx";
import { motion, AnimatePresence } from "framer-motion";
import styles from "./ResponseValidationBanner.module.scss";
import { ResponseValidationBannerProps } from "./types";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
import { FiAlertCircle } from "react-icons/fi";
import { LuChevronDown } from "react-icons/lu";

const ResponseValidationBanner: React.FC<ResponseValidationBannerProps> = ({
  errors,
  onErrorClick,
  className,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  if (!errors || errors.length === 0) return null;
  const count = errors.length;
  const hasMultiple = count > 1;

  return (
    <motion.div
      className={clsx(styles.banner, className)}
      initial={{
        opacity: 0,
        y: -8,
        scale: 0.98,
      }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}
      exit={{
        opacity: 0,
        y: -8,
        scale: 0.98,
      }}
      transition={{
        duration: 0.2,
        ease: "easeOut",
      }}
      role="alert"
      aria-live="polite"
    >
      <div className={styles.errorBorderAccent} />
      <div className={styles.inner}>
        {/* Ícone + Mensagem principal */}
        <div className={styles.header}>
          <div className={styles.summaryTitleContainer}>
            <div className={styles.iconWrapper}>
              <FiAlertCircle
                size={20}
                className={styles.icon}
                color="currentColor"
              />
            </div>

            <div className={styles.summary}>
              <p className={styles.summaryText}>
                {hasMultiple
                  ? `${count} campos precisam de atenção antes de enviar`
                  : "1 campo precisa de atenção antes de enviar"}
              </p>
            </div>
          </div>

          {/* Toggle expandir (só se tiver mais de 1 erro) */}
          {hasMultiple && (
            <button
              type="button"
              className={styles.toggleButton}
              onClick={() => setIsExpanded((prev) => !prev)}
              aria-expanded={isExpanded}
              aria-label={isExpanded ? "Ocultar detalhes" : "Ver detalhes"}
            >
              <span className={styles.toggleLabel}>
                {isExpanded ? "Ocultar" : "Ver todos"}
              </span>
              <motion.span
                animate={{
                  rotate: isExpanded ? 180 : 0,
                }}
                transition={{
                  duration: 0.2,
                }}
                className={styles.chevronWrapper}
              >
                <LuChevronDown size={16} color={"currentColor"} />
              </motion.span>
            </button>
          )}
        </div>

        {/* Lista de erros (colapsável) */}
        <AnimatePresence initial={false}>
          {(isExpanded || count === 1) && (
            <>
              <motion.ul
                className={styles.errorList}
                initial={{
                  height: 0,
                  opacity: 0,
                }}
                animate={{
                  height: "auto",
                  opacity: 1,
                }}
                exit={{
                  height: 0,
                  opacity: 0,
                }}
                transition={{
                  duration: 0.22,
                  ease: "easeInOut",
                }}
                role="list"
              >
                <BaseDivider
                  className={styles.bannerDivider}
                  color={"#fca5a5"}
                />
                {errors.map((error, index) => (
                  <li key={index} className={styles.errorItem}>
                    <span className={styles.bullet} aria-hidden="true">
                      •
                    </span>
                    {onErrorClick ? (
                      <button
                        type="button"
                        className={styles.errorLink}
                        onClick={() => onErrorClick(index)}
                      >
                        {error}
                      </button>
                    ) : (
                      <span>{error}</span>
                    )}
                  </li>
                ))}
              </motion.ul>
            </>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
};

export default ResponseValidationBanner;
