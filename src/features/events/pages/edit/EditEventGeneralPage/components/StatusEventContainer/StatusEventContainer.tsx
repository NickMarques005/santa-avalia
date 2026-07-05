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
      iconBg: string;
      dotColor: string;
    }
  > = {
    not_ready: {
      label: "Evento Incompleto",
      icon: FaTriangleExclamation,
      showButton: false,
      iconBg: "linear-gradient(135deg, #f59e0b, #fbbf24)",
      dotColor: "#f59e0b",
    },
    ready: {
      label: "Pronto para Publicar",
      icon: FaCircleCheck,
      showButton: true,
      iconBg: "linear-gradient(135deg, #22c55e, #4ade80)",
      dotColor: "#22c55e",
    },
    scheduled: {
      label: "Agendado",
      icon: FaClock,
      showButton: false,
      iconBg: "linear-gradient(135deg, #3b82f6, #60a5fa)",
      dotColor: "#3b82f6",
    },
    in_progress: {
      label: "Em Andamento",
      icon: FaPlay,
      showButton: false,
      iconBg: "linear-gradient(135deg, #9c27b0, #e91e63)",
      dotColor: "#e91e63",
    },
    completed: {
      label: "Encerrado",
      icon: FaFlag,
      showButton: false,
      iconBg: "linear-gradient(135deg, #64748b, #94a3b8)",
      dotColor: "#94a3b8",
    },
    cancelled: {
      label: "Cancelado",
      icon: FaBan,
      showButton: false,
      iconBg: "linear-gradient(135deg, #ef4444, #f97316)",
      dotColor: "#ef4444",
    },
  };

  const config = statusConfig[currentStatus];

  return (
    <div className={styles.statusContainer}>
      <div className={styles.statusBadge}>
        <div
          className={styles.iconContainer}
          style={{ background: config.iconBg }}
          aria-hidden="true"
        >
          <config.icon size={15} color="#ffffff" />
        </div>

        <span className={styles.statusLabel}>{config.label}</span>

        <span
          className={styles.dot}
          style={{ background: config.dotColor }}
          aria-hidden="true"
        />

        {config.showButton && onPublish && (
          <div className={styles.statusAction}>
            <Button
              leftIcon={FaRocket}
              onClick={onPublish}
              size="sm"
              variant="filled"
              scheme="primary"
            >
              Publicar
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default StatusEventContainer;
