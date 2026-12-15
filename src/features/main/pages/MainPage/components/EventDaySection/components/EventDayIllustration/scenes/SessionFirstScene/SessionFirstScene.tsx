import { LuClock, LuFolder } from "react-icons/lu";
import styles from "./SessionFirstScene.module.scss";
import { SESSION_FIRST_MOCK } from "../../../../constants/eventDayIllustrationMocks";

const { hours, now, current, next } = SESSION_FIRST_MOCK;

// Sessão em andamento primeiro: régua de horário com a linha "Agora", a
// Sessão 1 ao vivo em destaque (linha a avaliar) e a Sessão 2 apagada à direita
const SessionFirstScene = () => (
  <div className={styles.panel}>
    {hours.map((hour) => (
      <span key={hour} className={styles.hour}>
        {hour}
      </span>
    ))}
    <span className={styles.divider} />
    <span className={styles.gridLine} />

    {/* Fica por baixo dos cards das sessões */}
    <div className={styles.now}>
      <span className={styles.nowPill}>{now}</span>
      <span className={styles.nowLine} />
    </div>

    <div className={`${styles.session} ${styles.current}`}>
      <div className={styles.sessionHeader}>
        <span className={styles.sessionName}>{current.name}</span>
        <span className={`${styles.status} ${styles.live}`}>
          <i className={styles.liveDot} />
          {current.status}
        </span>
      </div>
      {current.projects.map((project, index) => (
        <div key={project} className={`${styles.project} ${index === 0 ? styles.highlighted : ""}`}>
          <LuFolder className={styles.folder} />
          <span className={styles.projectName}>{project}</span>
          {index === 0 && <span className={styles.evaluate}>{current.action}</span>}
        </div>
      ))}
    </div>

    <div className={`${styles.session} ${styles.upcoming}`}>
      <div className={styles.sessionHeader}>
        <span className={styles.sessionName}>{next.name}</span>
        <span className={styles.status}>
          <LuClock />
          {next.status}
        </span>
      </div>
      {next.projects.map((project) => (
        <div key={project} className={styles.project}>
          <LuFolder className={styles.folder} />
          <span className={styles.projectName}>{project}</span>
        </div>
      ))}
    </div>
  </div>
);

export default SessionFirstScene;
