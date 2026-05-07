import React, { useEffect, useState, useRef } from "react";
import { useDroppable } from "@dnd-kit/core";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import styles from "./DropTrashCan.module.scss";
import { DropTrashCanProps } from "./types";
import { LuTrash } from "react-icons/lu";

const DropTrashCan: React.FC<DropTrashCanProps> = ({
  isVisible = false,
  themeColor = "blue",
  className,
}) => {
  const trashCanId = "drop-trash-can";
  const { setNodeRef, isOver } = useDroppable({
    id: trashCanId,
    data: {
      type: "trash-can",
      cancelsDropOperation: true,
    },
  });
  const [shouldRender, setShouldRender] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Controla renderização com delay para animação de saída
  useEffect(() => {
    if (isVisible) {
      //console.log("[DropTrashCan] Lixeira APARECENDO");
      setShouldRender(true);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    } else {
      console.log("[DropTrashCan] Lixeira ESCONDENDO");
      // Delay para permitir animação de saída
      timeoutRef.current = setTimeout(() => {
        setShouldRender(false);
      }, 300);
    }
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [isVisible]);

  if (!shouldRender) return null;

  return (
    <AnimatePresence mode="wait">
      {isVisible && (
        <motion.div
          className={clsx(styles.trashCanWrapper, className)}
          initial={{
            opacity: 0,
            y: 20,
            scale: 0.8,
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: isOver ? 1.15 : 1,
          }}
          exit={{
            opacity: 0,
            y: 20,
            scale: 0.8,
          }}
          transition={{
            duration: 0.2,
            ease: "easeOut",
          }}
        >
          <div
            ref={setNodeRef}
            className={clsx(styles.trashCan, styles[`theme-${themeColor}`], {
              [styles.isOver]: isOver,
            })}
          >
            <motion.div
              className={styles.iconContainer}
              animate={{
                scale: isOver ? 1.2 : 1,
                rotate: isOver ? [0, -10, 10, -10, 0] : 0,
              }}
              transition={{
                scale: {
                  duration: 0.2,
                },
                rotate: {
                  duration: 0.4,
                  ease: "easeInOut",
                },
              }}
            >
              <LuTrash size={24} color="currentColor" className={styles.icon} />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DropTrashCan;
