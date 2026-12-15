import { LuCalendarDays, LuCheck, LuClock, LuZap } from "react-icons/lu";
import styles from "./AutoLifecycleScene.module.scss";
import { AUTO_LIFECYCLE_MOCK } from "../../../../constants/eventDayIllustrationMocks";

const { session, track, status, opens, closes, badge } = AUTO_LIFECYCLE_MOCK;

// Abertura e encerramento automáticos: no horário a sessão abre sozinha (pill
// e linha de abertura trocam) e o selo "Automático" entra por último
const AutoLifecycleScene = () => (
  <>
    <div className={styles.panel}>
      <span className={styles.tile}>
        <LuCalendarDays />
      </span>
      <span className={styles.title}>{session}</span>
      <span className={styles.subtitle}>{track}</span>

      {/* Antes e depois no mesmo lugar; o depois é o estado base */}
      <span className={`${styles.status} ${styles.closed} ${styles.before}`}>
        <i className={styles.statusDot} />
        {status.before}
      </span>
      <span className={`${styles.status} ${styles.after}`}>
        <i className={styles.statusDot} />
        {status.after}
      </span>

      <span className={styles.divider} />

      <div className={`${styles.row} ${styles.opens}`}>
        <span className={styles.icon}>
          <LuClock className={`${styles.clock} ${styles.before}`} />
          <span className={`${styles.check} ${styles.after}`}>
            <LuCheck />
          </span>
        </span>
        <span className={styles.label}>{opens.label}</span>
        <span className={`${styles.note} ${styles.before}`}>{opens.before}</span>
        <span className={`${styles.note} ${styles.done} ${styles.after}`}>{opens.after}</span>
      </div>

      <div className={`${styles.row} ${styles.closes}`}>
        <span className={styles.icon}>
          <LuClock className={styles.clock} />
        </span>
        <span className={styles.label}>{closes.label}</span>
        <span className={styles.note}>{closes.note}</span>
      </div>
    </div>

    <span className={styles.badge}>
      <LuZap className={styles.bolt} />
      {badge}
    </span>
  </>
);

export default AutoLifecycleScene;
