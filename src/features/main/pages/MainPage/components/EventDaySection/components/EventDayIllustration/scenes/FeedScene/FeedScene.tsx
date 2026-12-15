import styles from "./FeedScene.module.scss";
import InitialsAvatar from "../../../../../InitialsAvatar";
import { FEED_MOCK, FeedEntryMock } from "../../../../constants/eventDayIllustrationMocks";

const { title, progress, latest, previous } = FEED_MOCK;

// Anel em px do palco: diâmetro 115 e traço 11,7; começa às 12h
const RING_SIZE = 115;
const RING_STROKE = 11.7;
const RING_RADIUS = (RING_SIZE - RING_STROKE) / 2;
const RING_LENGTH = 2 * Math.PI * RING_RADIUS;
const SLICE = RING_LENGTH / progress.total;

const firstName = (name: string) => name.split(" ")[0];

const FeedRow = ({ entry, className, time }: { entry: FeedEntryMock; className?: string; time?: string }) => (
  <div className={`${styles.row} ${className ?? ""}`}>
    <InitialsAvatar name={entry.evaluator} color={entry.avatarColor} size={41} className={styles.avatar} />
    <span className={styles.text}>
      {firstName(entry.evaluator)} avaliou {entry.project}
    </span>
    <span className={styles.grade}>{entry.grade}</span>
    {time && <span className={styles.time}>{time}</span>}
  </div>
);

// Acompanhamento em tempo real: o feed de avaliações recebe uma nova no topo
// (as outras descem e a última sai) e o anel de progresso avança uma fatia
const FeedScene = () => (
  <>
    <div className={styles.panel}>
      <div className={styles.header}>
        <i className={styles.headerDot} />
        {title}
      </div>
      <span className={styles.divider} />

      <FeedRow entry={latest} time={latest.time} className={styles.latest} />

      {/* Desce um degrau quando a nova entra */}
      <div className={styles.stack}>
        {previous.map((entry, index) => (
          <FeedRow
            key={`${entry.evaluator}-${entry.project}`}
            entry={entry}
            className={styles[`slot${index}`]}
          />
        ))}
      </div>
    </div>

    <div className={styles.progress}>
      <svg className={styles.ring} viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`}>
        <circle className={styles.track} cx="50%" cy="50%" r={RING_RADIUS} strokeWidth={RING_STROKE} />
        <circle
          className={styles.arc}
          cx="50%"
          cy="50%"
          r={RING_RADIUS}
          strokeWidth={RING_STROKE}
          strokeDasharray={`${SLICE * (progress.done - 1)} ${RING_LENGTH}`}
        />
        {/* A fatia nova acende junto com a linha que entra */}
        <circle
          className={`${styles.arc} ${styles.arcNew}`}
          cx="50%"
          cy="50%"
          r={RING_RADIUS}
          strokeWidth={RING_STROKE}
          strokeDasharray={`0 ${SLICE * (progress.done - 1)} ${SLICE} ${RING_LENGTH}`}
        />
      </svg>
      <span className={styles.count}>
        <span className={styles.digits}>
          <span className={styles.before}>{progress.done - 1}</span>
          <span className={styles.after}>{progress.done}</span>
        </span>
        /{progress.total}
      </span>
      <span className={styles.countLabel}>{progress.label}</span>
      <span className={styles.status}>
        <i className={styles.statusDot} />
        {progress.status}
      </span>
    </div>
  </>
);

export default FeedScene;
