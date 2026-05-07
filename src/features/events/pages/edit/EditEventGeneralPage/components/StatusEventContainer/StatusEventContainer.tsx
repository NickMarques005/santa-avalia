import Button from "@/shared/components/controls/toggle/button/Button";
import React from "react";
import styles from "./StatusEventContainer.module.scss";
import { StatusEventContainerProps } from "./types";
import {
  FaRocket,
  FaBan,
  FaCircleCheck,
  FaClock,
  FaFlag,
  FaPlay,
  FaTriangleExclamation,
} from "react-icons/fa6";
import { IconType } from "react-icons";

const StatusEventContainer: React.FC<StatusEventContainerProps> = ({
  isReady,
  status,
  onPublish,
}) => {
  const getEventStatus = () => {
    if (status === "cancelled") return "cancelled";
    if (status === "completed") return "completed";
    if (status === "in_progress") return "in_progress";
    if (status === "upcoming") return "scheduled";
    if (!isReady) return "not_ready";
    return "ready";
  };
  const currentStatus = getEventStatus();

  const statusConfig: Record<
    string,
    {
      label: string;
      icon: IconType;
      showButton: boolean;
      className: string;
    }
  > = {
    not_ready: {
      label: "Evento Incompleto",
      icon: FaTriangleExclamation,
      showButton: false,
      className: styles.statusNotReady,
    },
    ready: {
      label: "Pronto para Publicar",
      icon: FaCircleCheck,
      showButton: true,
      className: styles.statusReady,
    },
    scheduled: {
      label: "Agendado",
      icon: FaClock,
      showButton: false,
      className: styles.statusScheduled,
    },
    in_progress: {
      label: "Em Andamento",
      icon: FaPlay,
      showButton: false,
      className: styles.statusInProgress,
    },
    completed: {
      label: "Encerrado",
      icon: FaFlag,
      showButton: false,
      className: styles.statusCompleted,
    },
    cancelled: {
      label: "Cancelado",
      icon: FaBan,
      showButton: false,
      className: styles.statusCancelled,
    },
  };

  const config = statusConfig[currentStatus];
  return (
    <div className={styles.statusContainer}>
      <div className={`${styles.statusBadge} ${config.className}`}>
        <div className={styles.iconContainer} aria-hidden="true">
          {config.icon && <config.icon size={16} color="currentColor" />}
        </div>
        <span className={styles.statusLabel}>{config.label}</span>
        {config.showButton && onPublish && (
          <div className={styles.statusAction}>
            <Button leftIcon={FaRocket} onClick={onPublish} size="sm">
              Publicar
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default StatusEventContainer;
