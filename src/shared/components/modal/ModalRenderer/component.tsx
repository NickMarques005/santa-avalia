import { useEffect, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import styles from "./ModalRenderer.module.scss";
import { ModalInstance } from "@/shared/types/components/modal.types";
import { ModalMap } from "./components/ModalMap";

interface Props {
  modals: ModalInstance[];
}

const ModalRenderer = ({ modals }: Props) => {
  const [renderedModals, setRenderedModals] = useState<ModalInstance[]>([]);

  // Adiciona ou atualiza modais renderizados
  useEffect(() => {
    setRenderedModals((prev) => {
      const updated = modals.map((modal) => {
        const existing = prev.find((m) => m.id === modal.id);
        if (!existing) return modal;
        return {
          ...existing,
          props: modal.props, // atualiza props
        };
      });
      return updated;
    });
  }, [modals]);

  // Remove modais que foram removidos da stack (com delay para animação)
  useEffect(() => {
    renderedModals.forEach((modal) => {
      const stillOpen = modals.find((m) => m.id === modal.id);
      if (!stillOpen) {
        setTimeout(() => {
          setRenderedModals((prev) => prev.filter((m) => m.id !== modal.id));
        }, 200); // duração da animação de saída
      }
    });
  }, [modals, renderedModals]);

  // ✅ Fecha o modal do topo da pilha ao clicar no overlay
  const handleOverlayClick = useCallback(() => {
    const top = renderedModals.at(-1);
    if (top?.onClose && !top.isBlocking) {
      top.onClose();
    }
  }, [renderedModals]);

  const hasModals = renderedModals.length > 0;

  return createPortal(
    <>
      {/* Overlay global */}
      <AnimatePresence>
        {hasModals && (
          <motion.div
            key="overlay"
            className={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleOverlayClick}
          />
        )}
      </AnimatePresence>

      {/* Modais individuais com wrapper transparente ao clique */}
      <AnimatePresence>
        {renderedModals.map(({ id, type, props }) => {
          const ModalComponent = ModalMap[type];
          return (
            <motion.div
              key={id}
              className={styles.wrapper}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ duration: 0.2 }}
            >
              <div className={styles.content}>
                <ModalComponent {...props} />
              </div>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </>,
    document.body
  );
};

export default ModalRenderer;
