import styles from "./WorkflowOverlay.module.scss";
import { WorkflowOverlayProps } from "./types";

// Elemento por cima do painel (popover, chip, item arrastado); pode sair do
// painel. Posição, tamanho e entrada vêm da cena
const WorkflowOverlay = ({ className, children }: WorkflowOverlayProps) => (
  <div className={`${styles.overlay} ${className ?? ""}`}>{children}</div>
);

export default WorkflowOverlay;
