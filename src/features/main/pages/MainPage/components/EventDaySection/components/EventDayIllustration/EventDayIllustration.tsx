import ScaledStage from "../../../ScaledStage";
import styles from "./EventDayIllustration.module.scss";
import { EventDayIllustrationProps } from "./types";
import { EVENT_DAY_ILLUSTRATION_SIZE } from "./constants";

// Moldura comum dos cards do Dia do evento: palco de 600×525 escalado para o
// recorte do card, sem fundo (o card já tem). Fora da tela tudo pausa
const EventDayIllustration = ({ scene: Scene, playing }: EventDayIllustrationProps) => (
  <ScaledStage
    width={EVENT_DAY_ILLUSTRATION_SIZE.width}
    height={EVENT_DAY_ILLUSTRATION_SIZE.height}
    active={playing}
    className={styles.frame}
  >
    <Scene />
  </ScaledStage>
);

export default EventDayIllustration;
