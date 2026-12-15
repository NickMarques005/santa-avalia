import { LuAward, LuGlobe, LuLock, LuStar, LuTrophy } from "react-icons/lu";
import styles from "./PublicPageWindow.module.scss";
import { RESULTS_AWARDS, RESULTS_EVENT } from "../../constants/resultsData";

const AWARD_ICON = { trophy: LuTrophy, star: LuStar, ribbon: LuAward };

// Um projeto por linha, com o prêmio que ganhou (sem nota: a nota pública é opcional no evento)
const AWARDED = RESULTS_AWARDS.flatMap((award) => award.projects.map((project) => ({ project, award })));

// Janela de navegador com a página pública do evento e os projetos premiados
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
      <span className={styles.subtitle}>Premiados</span>

      <ul className={styles.list}>
        {AWARDED.map(({ project, award }) => {
          const Icon = AWARD_ICON[award.icon];
          return (
            <li key={`${award.name}-${project}`} className={styles.row}>
              <span className={styles.icon}>
                <Icon />
              </span>
              <span className={styles.name}>{project}</span>
              <span className={styles.award}>{award.name}</span>
            </li>
          );
        })}
      </ul>
    </div>
  </div>
);

export default PublicPageWindow;
