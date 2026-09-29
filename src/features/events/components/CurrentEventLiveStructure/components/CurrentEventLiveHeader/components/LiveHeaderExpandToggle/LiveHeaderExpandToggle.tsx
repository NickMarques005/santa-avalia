import React from "react";
import clsx from "clsx";
import { TbChevronDown } from "react-icons/tb";
import styles from "./LiveHeaderExpandToggle.module.scss";

interface LiveHeaderExpandToggleProps {
  expanded: boolean;
  onToggle: () => void;
  // id do painel que o botão expande/recolhe (aria-controls)
  controlsId: string;
  className?: string;
}

// Alça na base do header: um "puxador" de vidro que alterna entre o modo
// compacto e o expandido. O chevron gira conforme o estado.
const LiveHeaderExpandToggle: React.FC<LiveHeaderExpandToggleProps> = ({
  expanded,
  onToggle,
  controlsId,
  className,
}) => (
  <button
    type="button"
    className={clsx(styles.toggle, expanded && styles.expanded, className)}
    onClick={onToggle}
    aria-expanded={expanded}
    aria-controls={controlsId}
    aria-label={expanded ? "Recolher detalhes do evento" : "Expandir detalhes do evento"}
    title={expanded ? "Recolher detalhes" : "Ver detalhes"}
  >
    <TbChevronDown size={16} className={styles.chevron} aria-hidden="true" />
  </button>
);

export default LiveHeaderExpandToggle;
