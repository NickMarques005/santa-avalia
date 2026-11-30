import React from "react";
import { useDroppable } from "@dnd-kit/core";
import { motion, AnimatePresence } from "framer-motion";
import clsx from "clsx";
import styles from "./EmptySectionContainer.module.scss";
import { EmptySectionContainerProps } from "./types";
import { LuInbox, LuMoveDown, LuPlus } from "react-icons/lu";

const EmptySectionContainer: React.FC<EmptySectionContainerProps> = ({
  sectionId,
  isDraggingToolbox = false,
  isDraggingContent = false,
}) => {
  const emptySectionId = `section-empty:${sectionId}`;
  const { setNodeRef, isOver } = useDroppable({
    id: emptySectionId,
    data: {
      type: "section-empty",
      sectionId,
    },
  });

  // Determina o estado visual
  const isToolboxOver = isDraggingToolbox && isOver;
  const isContentOver = isDraggingContent && isOver;
  const isAnyDragItemOver = isToolboxOver || isContentOver;
  return (
    <div
      ref={setNodeRef}
      className={clsx(styles.emptySectionContainer, {
        // Estado normal (sem drag)
        [styles.emptyState]: !isDraggingToolbox && !isDraggingContent,
        // Toolbox drag
        [styles.toolboxDrag]: isDraggingToolbox,
        [styles.toolboxOver]: isToolboxOver,
        // Content drag
        [styles.contentDrag]: isDraggingContent,
        [styles.contentOver]: isContentOver,
        "theme-drop-bg": isAnyDragItemOver,
        "theme-empty-section-over": isAnyDragItemOver,
      })}
    >
      <AnimatePresence mode="wait">
        {!isDraggingToolbox && !isDraggingContent && (
          <motion.div
            key="empty"
            className={styles.emptyContent}
            initial={{
              opacity: 0,
            }}
            animate={{
              opacity: 1,
            }}
            exit={{
              opacity: 0,
            }}
            transition={{
              duration: 0.15,
            }}
          >
            <LuInbox
              size={40}
              color="currentColor"
              className={styles.emptyIcon}
            />
            <div className={styles.emptyText}>
              <h3 className={styles.emptyTitle}>Seção vazia</h3>
              <p className={styles.emptyDescription}>
                Arraste campos da caixa de ferramentas ou reorganize campos
                existentes
              </p>
            </div>
          </motion.div>
        )}

        {/* DRAG DE TOOLBOX - Solte para adicionar */}
        {isDraggingToolbox && (
          <motion.div
            key="toolbox-drag"
            className={styles.toolboxDragContent}
            initial={{
              opacity: 0,
              scale: 0.95,
            }}
            animate={{
              opacity: 1,
              scale: isToolboxOver ? 1.02 : 1,
            }}
            exit={{
              opacity: 0,
              scale: 0.95,
            }}
            transition={{
              duration: 0.2,
            }}
          >
            <motion.div
              className={clsx(styles.toolboxIcon, "custom-empty-section-icon")}
              animate={{
                scale: isToolboxOver ? 1.1 : 1,
                rotate: isToolboxOver ? [0, -5, 5, -5, 0] : 0,
              }}
              transition={{
                scale: {
                  duration: 0.2,
                },
                rotate: {
                  duration: 0.4,
                },
              }}
            >
              <LuPlus size={28} color="currentColor" />
            </motion.div>
            <div className={styles.toolboxText}>
              <h3
                className={clsx(
                  styles.toolboxTitle,
                  "custom-empty-section-title",
                )}
              >
                {isToolboxOver ? "Solte para adicionar" : "Arraste aqui"}
              </h3>
              <p
                className={clsx(
                  styles.toolboxDescription,
                  "custom-empty-section-description",
                )}
              >
                {isToolboxOver
                  ? "Seu campo será adicionado nesta seção"
                  : "Adicione o primeiro campo desta seção"}
              </p>
            </div>
          </motion.div>
        )}

        {isDraggingContent && (
          <motion.div
            key="content-drag"
            className={styles.contentDragContent}
            initial={{
              opacity: 0,
              scale: 0.98,
            }}
            animate={{
              opacity: 1,
              scale: isContentOver ? 1.01 : 1,
            }}
            exit={{
              opacity: 0,
              scale: 0.98,
            }}
            transition={{
              duration: 0.2,
            }}
          >
            <motion.div
              className={clsx(styles.contentIcon, "custom-empty-section-icon")}
              animate={{
                scale: isContentOver ? 1.15 : 1,
                y: isContentOver ? -2 : 0,
              }}
              transition={{
                duration: 0.2,
              }}
            >
              <LuMoveDown size={28} color="currentColor" />
            </motion.div>
            <div className={styles.contentText}>
              <h3
                className={clsx(
                  styles.contentTitle,
                  "custom-empty-section-title",
                )}
              >
                {isContentOver ? "Solte aqui" : "Mova para esta seção"}
              </h3>
              <p
                className={clsx(
                  styles.contentDescription,
                  "custom-empty-section-description",
                )}
              >
                {isContentOver
                  ? "O campo será movido para esta seção"
                  : "Reorganize seus campos entre seções"}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
export default EmptySectionContainer;
