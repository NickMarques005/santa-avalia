import Button from "@/shared/components/controls/toggle/button/Button";
import React, { useRef, useState } from "react";
import clsx from "clsx";
import SignatureCanvas from "react-signature-canvas";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import styles from "./SignaturePanel.module.scss";
import { SignaturePanelProps } from "./types";
import { LuCheck, LuPenTool, LuRotateCcw, LuX } from "react-icons/lu";

const SignaturePanel: React.FC<SignaturePanelProps> = ({
  isOpen,
  onClose,
  onSave,
  initialSignature,
  themeColor = "blue",
}) => {
  const sigCanvasRef = useRef<SignatureCanvas>(null);
  const [isEmpty, setIsEmpty] = useState(true);

  // Carrega assinatura inicial se existir
  React.useEffect(() => {
    if (isOpen && initialSignature && sigCanvasRef.current) {
      sigCanvasRef.current.fromDataURL(initialSignature);
      setIsEmpty(false);
    }
  }, [isOpen, initialSignature]);
  const handleClear = () => {
    sigCanvasRef.current?.clear();
    setIsEmpty(true);
  };
  const handleSave = () => {
    if (sigCanvasRef.current && !isEmpty) {
      const dataURL = sigCanvasRef.current.toDataURL("image/png");
      onSave(dataURL);
      onClose();
    }
  };
  const handleBegin = () => {
    setIsEmpty(false);
  };
  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={onClose}
      size="md"
      hasOverlay
      overlayDismissible={false}
      className={styles.panel}
      contentClassName={clsx(themeColor && `theme-${themeColor}`)}
    >
      <div className={styles.container}>
        <div className={styles.header}>
          <h3 className={styles.title}>Assinatura Digital</h3>
          <button
            onClick={onClose}
            className={styles.closeButton}
            aria-label="Fechar"
          >
            <LuX size={20} color="#666" />
          </button>
        </div>

        <div className={styles.content}>
          <div className={styles.canvasWrapper}>
            <SignatureCanvas
              ref={sigCanvasRef}
              canvasProps={{
                className: styles.signatureCanvas,
              }}
              onBegin={handleBegin}
              penColor="#000"
              minWidth={0.5}
              maxWidth={2.5}
              velocityFilterWeight={0.7}
            />

            <div className={styles.signatureLine} />

            {isEmpty && (
              <div className={styles.placeholder}>
                <LuPenTool size={32} color="#9aa0a6" />
                <span>Assine aqui</span>
              </div>
            )}
          </div>

          <p className={styles.hint}>
            Use o mouse ou toque na tela para assinar
          </p>
        </div>

        <div className={styles.actions}>
          <Button
            leftIcon={LuRotateCcw}
            onClick={handleClear}
            disabled={isEmpty}
            size="md"
            variant="filled"
            scheme="white"
          >
            Limpar
          </Button>

          <div className={styles.rightActions}>
            <Button
              onClick={onClose}
              size="md"
              variant={"outline"}
              scheme={"neutral"}
            >
              Cancelar
            </Button>
            <Button
              rightIcon={LuCheck}
              onClick={handleSave}
              disabled={isEmpty}
              size="md"
              className="theme-primary-btn"
            >
              Salvar Assinatura
            </Button>
          </div>
        </div>
      </div>
    </BaseFloatingPanel>
  );
};

export default SignaturePanel;
