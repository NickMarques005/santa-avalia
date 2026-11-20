import React from "react";
import clsx from "clsx";
import { LuCircleCheckBig, LuFolderOpen, LuListChecks, LuX } from "react-icons/lu";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import Button from "@/shared/components/controls/toggle/button/Button";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import images from "@/shared/utils/ui/images/images";
import styles from "./PresentationFinishedPopup.module.scss";

interface PresentationFinishedPopupProps {
  isOpen: boolean;
  presentationName: string;
  /** Avatar da apresentação; sem ele o selo usa o ícone colorido de apresentação. */
  imageUrl?: string | null;
  projectCount?: number | null;
  evaluationCount?: number | null;
  onDismiss: () => void;
  onViewResults: () => void;
}

const { presentation_colorful_icon, illustrations } = images.presentation_images;

// Ilustração no topo + selo (avatar da apresentação) no canto inferior direito; corpo alinhado à esquerda.
const PresentationFinishedPopup: React.FC<PresentationFinishedPopupProps> = ({
  isOpen,
  presentationName,
  imageUrl,
  projectCount,
  evaluationCount,
  onDismiss,
  onViewResults,
}) => {
  const rows = [
    {
      icon: LuFolderOpen,
      value: projectCount,
      label: projectCount === 1 ? "projeto apresentado" : "projetos apresentados",
    },
    {
      icon: LuListChecks,
      value: evaluationCount,
      label: evaluationCount === 1 ? "avaliação concluída" : "avaliações concluídas",
    },
  ].filter((row) => typeof row.value === "number");

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={onDismiss}
      size="xs"
      hasOverlay
      overlayDismissible={false}
      contentClassName={styles.panel}
    >
      <div className={styles.banner}>
        {illustrations.presentation_finished_illustration && (
          <img
            src={illustrations.presentation_finished_illustration}
            alt=""
            aria-hidden="true"
            className={styles.bannerImage}
            draggable={false}
          />
        )}
        <IconToggleButton
          icon={LuX}
          iconSize={18}
          ariaLabel="Fechar aviso"
          onClick={onDismiss}
          variant="glass"
          scheme="white"
          size="sm"
          radius="circle"
          className={styles.closeButton}
        />
        <span className={clsx(styles.iconWrap, !imageUrl && styles.iconWrapFallback)} aria-hidden="true">
          <img src={imageUrl || presentation_colorful_icon} alt="" draggable={false} />
        </span>
      </div>

      <div className={styles.body}>
        <span className={styles.status}>
          <LuCircleCheckBig size={14} aria-hidden="true" />
          Apresentação encerrada
        </span>
        <h2 className={styles.title}>{presentationName}</h2>
        <p className={styles.message}>
          As notas finais foram calculadas e o resultado de cada projeto já está disponível.
        </p>

        {rows.length > 0 && (
          <ul className={styles.rows}>
            {rows.map(({ icon: Icon, value, label }) => (
              <li key={label} className={styles.row}>
                <span className={styles.rowIcon} aria-hidden="true">
                  <Icon size={16} />
                </span>
                <span className={styles.rowText}>
                  <strong>{value}</strong> {label}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className={styles.actions}>
        <Button variant="ghost" scheme="neutral" radius="pill" onClick={onDismiss}>
          Fechar
        </Button>
        <Button scheme="action" radius="pill" onClick={onViewResults}>
          Ver resultados
        </Button>
      </div>
    </BaseFloatingPanel>
  );
};

export default PresentationFinishedPopup;
