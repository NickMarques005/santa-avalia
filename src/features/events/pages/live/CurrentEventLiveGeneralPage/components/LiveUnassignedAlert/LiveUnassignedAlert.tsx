import React from "react";
import { TbAlertTriangle } from "react-icons/tb";
import Button from "@/shared/components/controls/toggle/button/Button";
import styles from "./LiveUnassignedAlert.module.scss";

interface LiveUnassignedAlertProps {
  projectNames: string[];
  // sem permissão de gerenciar recursos o alerta continua visível, só sem ação
  onResolve?: () => void;
}

const MAX_NAMES = 3;

const LiveUnassignedAlert: React.FC<LiveUnassignedAlertProps> = ({ projectNames, onResolve }) => {
  const count = projectNames.length;
  if (count === 0) return null;

  const visibleNames = projectNames.slice(0, MAX_NAMES).join(", ");
  const hiddenCount = count - MAX_NAMES;
  const namesLabel = hiddenCount > 0 ? `${visibleNames} e mais ${hiddenCount}` : visibleNames;

  return (
    <div className={styles.alert} role="alert">
      <span className={styles.icon} aria-hidden="true">
        <TbAlertTriangle size={26} />
      </span>

      <div className={styles.text}>
        <p className={styles.title}>
          {count} {count === 1 ? "projeto sem avaliador designado" : "projetos sem avaliador designado"} nesta sessão
        </p>
        <p className={styles.description}>
          {namesLabel} {count === 1 ? "possui" : "possuem"} avaliações sem avaliador atribuído e{" "}
          {count === 1 ? "pode" : "podem"} atrasar o andamento da sessão.
        </p>
      </div>

      {onResolve && (
        <Button scheme="primary" variant="filled" size="sm" onClick={onResolve} className={styles.action}>
          Resolver
        </Button>
      )}
    </div>
  );
};

export default LiveUnassignedAlert;
