import styles from "./ActivityGroupHeaderLabel.module.scss";

interface ActivityGroupHeaderLabelProps {
  label: string;
}

/**
 * Cabeçalho de grupo (data/período) dentro de uma lista/grid virtualizada.
 * Renderiza como uma linha normal (não sticky) — dentro de uma lista
 * virtualizada cada linha é posicionada de forma absoluta, o que não dá
 * espaço para o truque de `position: sticky` funcionar como antes.
 */
const ActivityGroupHeaderLabel = ({ label }: ActivityGroupHeaderLabelProps) => (
  <div className={styles.groupLabel}>{label}</div>
);

export default ActivityGroupHeaderLabel;
