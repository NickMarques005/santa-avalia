import ScaledStage from "../../../ScaledStage";
import styles from "./WorkflowIllustration.module.scss";
import { WorkflowIllustrationProps } from "./types";
import { WORKFLOW_ILLUSTRATION_SIZE } from "./constants";

// Moldura comum dos 4 cards do Fluxo: palco de 1200×900 escalado para o
// recorte do card (o quadriculado é do próprio card) e um glow framboesa
// sutil embaixo. A cena põe o painel e o que flutua sobre ele
const WorkflowIllustration = ({ children }: WorkflowIllustrationProps) => (
  <ScaledStage width={WORKFLOW_ILLUSTRATION_SIZE.width} height={WORKFLOW_ILLUSTRATION_SIZE.height}>
    <span className={styles.glow} />
    {children}
  </ScaledStage>
);

export default WorkflowIllustration;
