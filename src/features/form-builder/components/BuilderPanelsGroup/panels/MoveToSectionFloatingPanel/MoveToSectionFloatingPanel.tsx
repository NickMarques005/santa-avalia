import Button from "@/shared/components/controls/toggle/button/Button";
import { useState, forwardRef } from "react";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import styles from "./MoveToSectionFloatingPanel.module.scss";
import clsx from "clsx";
import { MoveToSectionFloatingPanelProps } from "./types";
import { LuCheck, LuInbox } from "react-icons/lu";

const MoveToSectionFloatingPanel = forwardRef<
  HTMLDivElement,
  MoveToSectionFloatingPanelProps
>(
  (
    { isOpen, onClose, sections, onConfirm, isLoading = false, itemsCount = 1 },
    ref,
  ) => {
    const [selectedSectionId, setSelectedSectionId] = useState<string | null>(
      null,
    );

    const handleConfirm = async () => {
      if (!selectedSectionId) return;
      try {
        await onConfirm(selectedSectionId);
        setSelectedSectionId(null);
        onClose();
      } catch (error) {
        console.error("Erro ao mover conteúdo:", error);
      }
    };

    const handleCancel = () => {
      setSelectedSectionId(null);
      onClose();
    };

    // Não filtra mais por currentSectionId - permite mover para qualquer seção
    const availableSections = sections;
    const itemText = itemsCount === 1 ? "item" : "itens";
    const moveText =
      itemsCount === 1 ? "Mover Item" : `Mover ${itemsCount} Itens`;

    return (
      <BaseFloatingPanel
        isOpen={isOpen}
        onClose={onClose}
        size="xs"
        maxHeight="auto"
        className={styles.customPanel}
        contentClassName={styles.customPanelContent}
        overlayDismissible={!isLoading}
      >
        <div className={styles.container} ref={ref}>
          <header className={styles.header}>
            <h2 className={styles.title}>Mover para Seção</h2>
            <p className={styles.subtitle}>
              {itemsCount === 1
                ? "Selecione a seção de destino para mover o item"
                : `Selecione a seção de destino para mover os ${itemsCount} ${itemText} selecionados`}
            </p>
          </header>

          <div className={styles.sectionList}>
            {availableSections.length === 0 ? (
              <div className={styles.emptyState}>
                <LuInbox size={32} color="#9ca3af" />
                <p className={styles.emptyText}>Não há seções disponíveis</p>
              </div>
            ) : (
              availableSections.map((section) => (
                <div
                  key={section.id}
                  className={clsx(
                    styles.sectionItem,
                    selectedSectionId === section.id && styles.selected,
                  )}
                  onClick={() => setSelectedSectionId(section.id)}
                >
                  <div className={styles.checkbox}>
                    {selectedSectionId === section.id && (
                      <LuCheck size={16} color="#fff" />
                    )}
                  </div>
                  <div className={styles.sectionInfo}>
                    <span className={styles.sectionTitle}>
                      {section.title || "Seção sem título"}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className={styles.actionsRow}>
            <div className={styles.actionsContainer}>
              <Button
                onClick={handleCancel}
                disabled={isLoading}
                size="md"
                radius="pill"
              >
                Cancelar
              </Button>
              <Button
                onClick={handleConfirm}
                disabled={
                  isLoading ||
                  !selectedSectionId ||
                  availableSections.length === 0
                }
                loading={isLoading}
                size="md"
                radius="pill"
              >
                {moveText}
              </Button>
            </div>
          </div>
        </div>
      </BaseFloatingPanel>
    );
  },
);

MoveToSectionFloatingPanel.displayName = "MoveToSectionFloatingPanel";
export default MoveToSectionFloatingPanel;
