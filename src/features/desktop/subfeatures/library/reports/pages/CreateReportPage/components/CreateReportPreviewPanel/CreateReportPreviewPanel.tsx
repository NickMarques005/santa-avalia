import React from "react";
import { LuEye } from "react-icons/lu";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import styles from "./CreateReportPreviewPanel.module.scss";

interface CreateReportPreviewPanelProps {
  isOpen: boolean;
  onClose: () => void;
  // A prévia (ou o aviso de que ainda não há o que mostrar).
  children: React.ReactNode;
}

// Prévia em painel — usada quando a tela é estreita demais pra manter a coluna fixa.
const CreateReportPreviewPanel: React.FC<CreateReportPreviewPanelProps> = ({
  isOpen,
  onClose,
  children,
}) => (
  <BaseFloatingPanel isOpen={isOpen} onClose={onClose} size="sm" height="min(820px, calc(100vh - 3rem))">
    <FloatingPanelHeader
      title="Prévia do relatório"
      subtitle="Exemplo de como o seu relatório pode ficar."
      icon={LuEye}
      onClose={onClose}
    />
    <div className={styles.body}>
      {children}
    </div>
  </BaseFloatingPanel>
);

export default CreateReportPreviewPanel;
