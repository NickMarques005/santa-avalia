import Button from "@/shared/components/controls/toggle/button/Button";
import React from "react";
import styles from "./PrintOptionsFooter.module.scss";
import { PrintOptionsFooterProps } from "./types";
import { LuEye, LuPrinter } from "react-icons/lu";

const PrintOptionsFooter: React.FC<PrintOptionsFooterProps> = ({
  onCancel,
  onPreview,
  onPrint,
  canPrint,
  isLoading,
  isPrinting,
}) => {
  return (
    <div className={styles.footer}>
      <div className={styles.actions}>
        <Button
          scheme="neutral"
          variant="outline"
          onClick={onCancel}
          disabled={isLoading}
        >
          Cancelar
        </Button>

        <Button
          scheme="neutral"
          variant="outline"
          leftIcon={LuEye}
          onClick={onPreview}
          disabled={!canPrint || isLoading}
        >
          Preview
        </Button>

        <Button
          scheme="action"
          leftIcon={LuPrinter}
          onClick={onPrint}
          disabled={!canPrint || isLoading}
          loading={isLoading}
        >
          {isPrinting ? "Imprimindo..." : "Imprimir"}
        </Button>
      </div>
    </div>
  );
};

export default PrintOptionsFooter;
