import React from "react";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import styles from "./ImportQuestionsSidebarHeader.module.scss";
import { ImportQuestionsSidebarHeaderProps } from "./types";
import { LuFileInput, LuX } from "react-icons/lu";

const ImportQuestionsSidebarHeader: React.FC<
  ImportQuestionsSidebarHeaderProps
> = ({ onClose }) => {
  return (
    <div className={styles.header}>
      <div className={styles.titleWrapper}>
        <div className={styles.iconBadge}>
          <LuFileInput size={24} color="currentColor" />
        </div>
        <div className={styles.textContent}>
          <h3 className={styles.title}>Importar Questões</h3>
        </div>
      </div>

      <IconToggleButton
        icon={LuX}
        iconSize={20}
        ariaLabel="Fechar painel de importação"
        onClick={onClose}
        variant="glass"
        radius="circle"
        size="sm"
        className={styles.closeButton}
      />
    </div>
  );
};

export default ImportQuestionsSidebarHeader;
