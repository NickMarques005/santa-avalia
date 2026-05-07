import Button from "@/shared/components/controls/toggle/button/Button";
import React from "react";
import styles from "./StatusEventBalloon.module.scss";
import { StatusEventBalloonProps } from "./types";
import CustomBalloon from "@/shared/components/overlay/balloon/CustomBalloon";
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

const StatusEventBalloon: React.FC<StatusEventBalloonProps> = ({
  isReady,
  status,
  onPublish,
  variant = "dark",
  placement = "bottom-end",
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
      color: string;
      bgGradient: string;
    }
  > = {
    not_ready: {
      label: "Evento Incompleto",
      icon: FaTriangleExclamation,
      showButton: false,
      color: "#ff9800",
      bgGradient: "linear-gradient(135deg, #ff9800, #ffb74d)",
    },
    ready: {
      label: "Pronto para Publicar",
      icon: FaCircleCheck,
      showButton: true,
      color: "#2e7d32",
      bgGradient: "linear-gradient(135deg, #3bcc43ff, #66bb6a)",
    },
    scheduled: {
      label: "Agendado",
      icon: FaClock,
      showButton: false,
      color: "#1976d2",
      bgGradient: "linear-gradient(135deg, #2e88e2ff, #42a5f5)",
    },
    in_progress: {
      label: "Em Andamento",
      icon: FaPlay,
      showButton: false,
      color: "#9c27b0",
      bgGradient: "linear-gradient(135deg, #9c27b0, #e91e63)",
    },
    completed: {
      label: "Encerrado",
      icon: FaFlag,
      showButton: false,
      color: "#607d8b",
      bgGradient: "linear-gradient(135deg, #607d8b, #90a4ae)",
    },
    cancelled: {
      label: "Cancelado",
      icon: FaBan,
      showButton: false,
      color: "#ef4444",
      bgGradient: "linear-gradient(135deg, #ef4444, #f97316)",
    },
  };

  const config = statusConfig[currentStatus];

  const triggerButton = (
    <div className={styles.triggerButton}>
      <div
        className={styles.statusIcon}
        style={{
          background: config.bgGradient,
        }}
      >
        {config.icon && <config.icon size={16} color="#ffffff" />}
      </div>
    </div>
  );
  return (
    <CustomBalloon
      triggerButton={triggerButton}
      variant={variant}
      placement={placement}
      maxWidth={280}
      ariaLabel="Status do evento"
      balloonClassName={styles.balloonContent}
    >
      <div className={styles.statusContainer}>
        <div className={styles.statusHeader}>
          <div
            className={styles.statusIconLarge}
            style={{
              background: config.bgGradient,
            }}
          >
            {config.icon && <config.icon size={20} color="#ffffff" />}
          </div>
          <div className={styles.statusInfo}>
            <span className={styles.statusLabel}>Status</span>
            <span className={styles.statusText}>{config.label}</span>
          </div>
        </div>

        {config.showButton && onPublish && (
          <div className={styles.actionContainer}>
            <Button leftIcon={FaRocket} onClick={onPublish} size="md">
              Publicar Evento
            </Button>
          </div>
        )}
      </div>
    </CustomBalloon>
  );
};
export default StatusEventBalloon;
