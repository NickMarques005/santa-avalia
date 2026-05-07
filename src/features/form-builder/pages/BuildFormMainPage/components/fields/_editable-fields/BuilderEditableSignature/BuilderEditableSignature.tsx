import React from "react";
import clsx from "clsx";
import styles from "./BuilderEditableSignature.module.scss";
import { BuilderEditableSignatureProps } from "./types";
import MiniPreviewContainer from "../MiniPreviewContainer";
import { LuInfo, LuPenTool } from "react-icons/lu";

const BuilderEditableSignature: React.FC<BuilderEditableSignatureProps> = ({
  disabled = false,
  className,
  themeColor = "blue",
}) => {
  // Preview de visualização - canvas de assinatura
  const SignaturePreviewContent = () => (
    <div className={styles.signatureCanvas}>
      <div className={styles.canvasPlaceholder}>
        <LuPenTool size={32} className={styles.penIcon} color="currentColor" />
        <span className={styles.placeholderText}>Clique para assinar</span>
      </div>
      <div className={styles.signatureLine} />
    </div>
  );
  if (disabled) {
    return (
      <div className={clsx(styles.signaturePreviewWrapper, className)}>
        <SignaturePreviewContent />
      </div>
    );
  }

  // Modo Builder
  return (
    <div
      className={clsx(
        styles.signatureBuilder,
        `theme-${themeColor}`,
        className,
      )}
    >
      <div className={styles.infoSection}>
        <div className={clsx(styles.infoBox, "theme-info-box")}>
          <LuInfo size={18} className="infoIcon" color="currentColor" />
          <div className={styles.infoContent}>
            <p className={"infoTitle"}>Campo de Assinatura</p>
            <p className={"infoDescription"}>
              O respondente poderá desenhar sua assinatura usando mouse, touch
              ou caneta digital.
            </p>
          </div>
        </div>
      </div>

      <MiniPreviewContainer>
        <SignaturePreviewContent />
      </MiniPreviewContainer>
    </div>
  );
};

export default BuilderEditableSignature;
