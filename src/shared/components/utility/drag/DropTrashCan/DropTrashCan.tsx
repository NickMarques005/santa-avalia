import React, { useEffect, useState, useRef } from "react";
import { useDroppable } from "@dnd-kit/core";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import { LuTrash } from "react-icons/lu";
import styles from "./DropTrashCan.module.scss";
import { DEFAULT_DROP_TRASH_CAN_ID, DropTrashCanProps } from "./types";

// Extraído de src/features/form-builder/components/drop/DropTrashCan —
// mesmo comportamento (droppable com cancelsDropOperation, delay de saída
// pra animação), generalizado: cor de destaque via prop/CSS var em vez de
// classe de tema do form-builder, id do droppable configurável pra permitir
// mais de uma instância na mesma página.
const DropTrashCan: React.FC<DropTrashCanProps> = ({
  isVisible = false,
  dropId = DEFAULT_DROP_TRASH_CAN_ID,
  activeColor,
  className,
}) => {
  const { setNodeRef, isOver } = useDroppable({
    id: dropId,
    data: {
      type: "trash-can",
      cancelsDropOperation: true,
    },
  });
  const [shouldRender, setShouldRender] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Controla renderização com delay para animação de saída
  useEffect(() => {
    if (isVisible) {
      setShouldRender(true);
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    } else {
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
          initial={{ opacity: 0, y: 20, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: isOver ? 1.15 : 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.8 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
        >
          <div
            ref={setNodeRef}
            className={clsx(styles.trashCan, isOver && styles.isOver)}
            style={
              activeColor
                ? ({ "--drop-trash-active-color": activeColor } as React.CSSProperties)
                : undefined
            }
          >
            <motion.div
              className={styles.iconContainer}
              animate={{
                scale: isOver ? 1.2 : 1,
                rotate: isOver ? [0, -10, 10, -10, 0] : 0,
              }}
              transition={{
                scale: { duration: 0.2 },
                rotate: { duration: 0.4, ease: "easeInOut" },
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
