import Button from "@/shared/components/controls/toggle/button/Button";
import React, { useState } from "react";
import clsx from "clsx";
import styles from "./ResponseSignatureField.module.scss";
import { ResponseSignatureFieldProps } from "./types";
import SignaturePanel from "@/shared/components/media/signature/SignaturePanel";
import { LuPenTool, LuTrash2 } from "react-icons/lu";
import { getThemeColor } from "@/features/form-builder/constants/form.theme.map.colors";

const ResponseSignatureField: React.FC<ResponseSignatureFieldProps> = ({
  value,
  onChange,
  readOnly = false,
  themeColor = "blue",
  className,
}) => {
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const signatureData = value as string | undefined;
  const handleOpenModal = () => {
    if (!readOnly) {
      setIsPanelOpen(true);
    }
  };

  const handleSaveSignature = (dataURL: string) => {
    onChange?.(dataURL);
  };

  const handleClearSignature = () => {
    onChange?.(undefined);
  };

  return (
    <div
      className={clsx(styles.fieldWrapper, className)}
      style={{ "--theme-color": getThemeColor(themeColor) } as React.CSSProperties}
    >
      <div
        className={clsx(
          styles.signatureCanvas,
          readOnly && styles.readOnly,
          signatureData && styles.hasSignature,
        )}
        onClick={handleOpenModal}
      >
        {signatureData ? (
          <div className={styles.signaturePreview}>
            <img
              src={signatureData}
              alt="Assinatura"
              className={styles.signatureImage}
            />
          </div>
        ) : (
          <div className={styles.canvasPlaceholder}>
            <LuPenTool size={32} color="#9aa0a6" />
            <span className={styles.placeholderText}>
              {readOnly ? "Sem assinatura" : "Clique para assinar"}
            </span>
          </div>
        )}
        <div className={styles.signatureLine} />
      </div>

      {signatureData && !readOnly && (
        <div className={styles.actions}>
          <Button
            leftIcon={LuPenTool}
            onClick={handleOpenModal}
            size="sm"
            className="theme-secondary-btn"
          >
            Editar Assinatura
          </Button>
          <Button leftIcon={LuTrash2} onClick={handleClearSignature} size="sm" variant="filled" scheme="white">
            Limpar
          </Button>
        </div>
      )}

      <SignaturePanel
        isOpen={isPanelOpen}
        onClose={() => setIsPanelOpen(false)}
        onSave={handleSaveSignature}
        initialSignature={signatureData}
        themeColor={themeColor}
      />
    </div>
  );
};

export default ResponseSignatureField;
