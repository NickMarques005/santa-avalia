import React from "react";
import clsx from "clsx";
import { LuCircleCheckBig, LuFolderOpen, LuListChecks, LuX } from "react-icons/lu";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import Button from "@/shared/components/controls/toggle/button/Button";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import images from "@/shared/utils/ui/images/images";
import styles from "./EventClosedPopup.module.scss";

interface EventClosedPopupProps {
  isOpen: boolean;
  eventName: string;
  /** Imagem do evento; sem ela o selo usa o ícone colorido de evento. */
  imageUrl?: string | null;
  /** Encerrado antes do horário previsto por um organizador. */
  closedEarly?: boolean;
  projectCount?: number | null;
  evaluationCount?: number | null;
  onDismiss: () => void;
  onViewResults: () => void;
}

const { event_closed_illustration } = images.event_images.illustrations;

// Irmão do PresentationFinishedPopup: ilustração no topo + selo com a imagem do evento.
const EventClosedPopup: React.FC<EventClosedPopupProps> = ({
  isOpen,
  eventName,
  imageUrl,
  closedEarly = false,
  projectCount,
  evaluationCount,
  onDismiss,
  onViewResults,
}) => {
  const rows = [
    {
      icon: LuFolderOpen,
      value: projectCount,
      label: projectCount === 1 ? "projeto no evento" : "projetos no evento",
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
        {event_closed_illustration && (
          <img
            src={event_closed_illustration}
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
          <img src={imageUrl || images.event_images.icons.event_colorful_icon} alt="" draggable={false} />
        </span>
      </div>

      <div className={styles.body}>
        <span className={styles.status}>
          <LuCircleCheckBig size={14} aria-hidden="true" />
          {closedEarly ? "Encerrado antes do previsto" : "Evento encerrado"}
        </span>
        <h2 className={styles.title}>{eventName}</h2>
        <p className={styles.message}>
          O evento chegou ao fim. Obrigado por fazer parte! Veja como foi a participação e acompanhe os resultados.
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

export default EventClosedPopup;
