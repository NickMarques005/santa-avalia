import { CSSProperties } from "react";
import { LuGlobe, LuLock } from "react-icons/lu";
import styles from "./PublicPageWindow.module.scss";
import { RESULTS_EVENT, RESULTS_RANKING } from "../../constants/resultsData";
import { barFill, formatGrade } from "../../helpers/ranking";

// Janela de navegador com a página pública do evento e o Top 10
const PublicPageWindow = () => (
  <div className={styles.window}>
    <div className={styles.chrome}>
      <span className={styles.dots}>
        <i />
        <i />
        <i />
      </span>
      <span className={styles.address}>
        <LuLock />
        santaavalia.com/e/{RESULTS_EVENT.slug}
      </span>
    </div>

    <div className={styles.body}>
      <span className={styles.badge}>
        <LuGlobe /> Público
      </span>
      <span className={styles.title}>{RESULTS_EVENT.name}</span>
      <span className={styles.subtitle}>Top 10</span>

      <ol className={styles.list}>
        {RESULTS_RANKING.map((project) => (
          <li key={project.name} className={styles.row}>
            <span className={styles.position}>{project.position}</span>
            <span className={styles.info}>
              <span className={styles.name}>{project.name}</span>
              <span
                className={styles.bar}
                style={{ "--fill": barFill(project.grade) } as CSSProperties}
              />
            </span>
            <span className={styles.grade}>{formatGrade(project.grade)}</span>
          </li>
        ))}
      </ol>
    </div>
  </div>
);

export default PublicPageWindow;
