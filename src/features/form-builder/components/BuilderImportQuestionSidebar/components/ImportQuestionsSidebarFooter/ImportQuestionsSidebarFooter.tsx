import Button from "@/shared/components/controls/toggle/button/Button";
import React from "react";
import styles from "./ImportQuestionsSidebarFooter.module.scss";
import { ImportQuestionsSidebarFooterProps } from "./types";

const ImportQuestionsSidebarFooter: React.FC<
  ImportQuestionsSidebarFooterProps
> = ({ selectedCount, isImporting, onImport }) => {
  const isDisabled = selectedCount === 0 || isImporting;

  return (
    <div className={styles.footer}>
      <div className={styles.actions}>
        <Button
          onClick={onImport}
          disabled={isDisabled}
          loading={isImporting}
          width={"100%"}
          className={styles.importButton}
        >{`Importar ${selectedCount > 0 ? `(${selectedCount})` : ""}`}</Button>
      </div>
    </div>
  );
};

export default ImportQuestionsSidebarFooter;
