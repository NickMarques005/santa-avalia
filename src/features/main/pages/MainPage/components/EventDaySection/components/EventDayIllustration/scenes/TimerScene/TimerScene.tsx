import { CSSProperties } from "react";
import { LuTriangleAlert } from "react-icons/lu";
import styles from "./TimerScene.module.scss";
import { TIMER_MOCK } from "../../../../constants/eventDayIllustrationMocks";

const { label, plannedMinutes, fromSeconds, toSeconds, exceeded, alert } = TIMER_MOCK;

const pad = (value: number) => String(value).padStart(2, "0");
const planned = plannedMinutes * 60;
// Um item por segundo da contagem; a faixa sobe um item por passo
const ticks = Array.from({ length: toSeconds - fromSeconds + 1 }, (_, index) => fromSeconds + index);
const steps = ticks.length - 1;

// Anel em px do palco: diâmetro 298 e traço 20,7; começa às 12h
const RING_SIZE = 298;
const RING_STROKE = 20.7;
const RING_RADIUS = (RING_SIZE - RING_STROKE) / 2;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;
// Excedido no começo e no fim da contagem, em fração da volta
const overStart = (fromSeconds - planned) / planned;
const overEnd = (toSeconds - planned) / planned;

const sceneVars = {
  "--steps": steps,
  "--cover-turn": `${(overEnd - overStart) * 360}deg`,
} as CSSProperties;

// Segundos que contam: janela de um item com a faixa de todos dentro
const Seconds = ({ toText }: { toText: (seconds: number) => string }) => (
  <span className={styles.window}>
    <span className={styles.strip}>
      {ticks.map((seconds) => (
        <span key={seconds}>{toText(seconds)}</span>
      ))}
    </span>
  </span>
);

const Arc = ({ className, dash }: { className: string; dash: string }) => (
  <svg className={`${styles.ring} ${className}`} viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}>
    <circle cx="50%" cy="50%" r={RING_RADIUS} strokeWidth={RING_STROKE} strokeDasharray={dash} />
  </svg>
);

// Cronômetro por avaliação: o tempo previsto já passou (anel completo em
// framboesa), o excedido cresce em âmbar a partir do topo e o alerta entra no fim
const TimerScene = () => (
  <div className={styles.scene} style={sceneVars}>
    <div className={styles.dial}>
      <Arc className={styles.full} dash={`${RING_LENGTH} ${RING_LENGTH}`} />
      <Arc className={styles.over} dash={`${overEnd * RING_LENGTH} ${RING_LENGTH}`} />
      {/* Cobre o que ainda não excedeu e gira até sair de cima do âmbar */}
      <Arc
        className={styles.cover}
        dash={`0 ${overStart * RING_LENGTH} ${(overEnd - overStart) * RING_LENGTH} ${RING_LENGTH}`}
      />

      <span className={styles.label}>{label}</span>
      <span className={styles.clock}>
        {pad(Math.floor(fromSeconds / 60))}:
        <Seconds toText={(seconds) => pad(seconds % 60)} />
      </span>
      <span className={styles.exceeded}>
        +00:
        <Seconds toText={(seconds) => pad(seconds - planned)} />
        &nbsp;{exceeded}
      </span>
    </div>

    <div className={styles.alert}>
      <LuTriangleAlert className={styles.alertIcon} />
      <span className={styles.alertTitle}>{alert.title}</span>
      <span className={styles.alertText}>
        {alert.project} · {plannedMinutes} min previstos
      </span>
    </div>
  </div>
);

export default TimerScene;
