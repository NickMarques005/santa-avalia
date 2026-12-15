import styles from "./WorkflowPanel.module.scss";
import { WorkflowPanelProps } from "./types";

// Painel claro ancorado no canto de cima à esquerda; passa da borda à direita
// e (salvo --panel-bottom) embaixo, então só os cantos da esquerda aparecem
const WorkflowPanel = ({ className, children }: WorkflowPanelProps) => (
  <div className={`${styles.panel} ${className ?? ""}`}>{children}</div>
);

export default WorkflowPanel;
