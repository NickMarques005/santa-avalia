import { useEffect, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import styles from "./ModalRenderer.module.scss";
import { ModalInstance, OverlayConfig } from "@/shared/types/components/modal.types";
import { ModalMap } from "./components/ModalMap";
import { OverlayLayerProvider } from "@/app/contexts/local/ui/OverlayLayerContext";
import { Z_INDEX } from "@/shared/styles/utils/z-index";

// Dropdowns dentro de um modal precisam ficar acima do próprio modal
// ($z-index-modal), mesmo tratamento aplicado em BaseFloatingPanel.
const MODAL_DROPDOWN_Z_INDEX = Z_INDEX.modal + 10;

interface Props {
  modals: ModalInstance[];
}

const DEFAULT_OVERLAY: Required<OverlayConfig> = {
  opacity: 0.5,
  blur: false,
  color: "",
};

const resolveOverlayConfig = (
  modal: ModalInstance | undefined
): Required<OverlayConfig> => {
  if (!modal) return DEFAULT_OVERLAY;

  const fromMap = ModalMap[modal.type]?.overlayConfig ?? {};
  const fromInstance = modal.overlayConfig ?? {};

  // Prioridade: instância > ModalMap > defaults
  const merged = { ...DEFAULT_OVERLAY, ...fromMap, ...fromInstance };
  return merged;
};

const ModalRenderer = ({ modals }: Props) => {
  const [renderedModals, setRenderedModals] = useState<ModalInstance[]>([]);

  // Scroll lock centralizado (antes ficava no BaseModal)
  useEffect(() => {
    if (modals.length > 0) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [modals.length]);

  // Adiciona ou atualiza modais renderizados
  useEffect(() => {
    setRenderedModals((prev) => {
      return modals.map((modal) => {
        const existing = prev.find((m) => m.id === modal.id);
        if (!existing) return modal;
        return { ...existing, props: modal.props };
      });
    });
  }, [modals]);

  // Remove modais que saíram da stack (com delay para animação de saída)
  useEffect(() => {
    renderedModals.forEach((modal) => {
      const stillOpen = modals.find((m) => m.id === modal.id);
      if (!stillOpen) {
        setTimeout(() => {
          setRenderedModals((prev) => prev.filter((m) => m.id !== modal.id));
        }, 200);
      }
    });
  }, [modals, renderedModals]);

  // Fix do .at() — compatível com targets ES anteriores ao ES2022
  const topModal =
    renderedModals.length > 0
      ? renderedModals[renderedModals.length - 1]
      : undefined;

  const handleOverlayClick = useCallback(() => {
    if (topModal?.onClose && !topModal.isBlocking) {
      topModal.onClose();
    }
  }, [topModal]);

  const hasModals = renderedModals.length > 0;
  const overlayConfig = resolveOverlayConfig(topModal);

  const overlayBackground = overlayConfig.color
    ? overlayConfig.color
    : `rgba(0, 0, 0, ${overlayConfig.opacity})`;

  return createPortal(
    <>
      {/* Overlay global — um único elemento para toda a stack */}
      <AnimatePresence>
        {hasModals && (
          <motion.div
            key="overlay"
            className={styles.overlay}
            style={{
              background: overlayBackground,
              backdropFilter: overlayConfig.blur ? "blur(4px)" : "none",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleOverlayClick}
          />
        )}
      </AnimatePresence>

      {/* Modais individuais */}
      <AnimatePresence>
        {renderedModals.map(({ id, type, props }) => {
          const { component: ModalComponent } = ModalMap[type];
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
                <OverlayLayerProvider zIndex={MODAL_DROPDOWN_Z_INDEX}>
                  <ModalComponent {...props} />
                </OverlayLayerProvider>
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