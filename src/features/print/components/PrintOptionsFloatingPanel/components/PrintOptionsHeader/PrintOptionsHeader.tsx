import React from "react";
import styles from "./PrintOptionsHeader.module.scss";
import { PrintOptionsHeaderProps } from "./types";
import PrintTypeBox from "../../../PrintTypeBox";
import { LuPrinter, LuX } from "react-icons/lu";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";

const PrintOptionsHeader: React.FC<PrintOptionsHeaderProps> = ({
  documentType,
  onClose,
  closeDisabled,
}) => {
  return (
    <div className={styles.header}>
      <div className={styles.topSection}>
        <div className={styles.infoContainer}>
          <div className={styles.iconContainer}>
            <LuPrinter size={24} color={"#888"} />
          </div>
          <div className={styles.titleContainer}>
            <h2 className={styles.title}>Opções de Impressão</h2>
            <p className={styles.subtitle}>
              Configure como deseja imprimir o documento
            </p>
          </div>
        </div>

        <IconToggleButton
          icon={LuX}
          iconSize={20}
          ariaLabel="Fechar"
          variant="glass"
          scheme="neutral"
          size="md"
          disabled={closeDisabled}
          onClick={onClose}
        />
      </div>

      <div className={styles.printTypeContainer}>
        <PrintTypeBox type={documentType} />
      </div>
    </div>
  );
};
export default PrintOptionsHeader;
