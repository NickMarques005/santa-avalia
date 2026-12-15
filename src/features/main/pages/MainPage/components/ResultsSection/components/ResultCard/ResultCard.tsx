import { LuAward, LuCheck, LuRuler, LuStar, LuTrophy, LuUsers } from "react-icons/lu";
import styles from "./ResultCard.module.scss";
import LandingMascot from "../../../LandingMascot";
import { RESULTS_AWARDS, RESULTS_EVENT } from "../../constants/resultsData";

const AWARD_ICON = { trophy: LuTrophy, star: LuStar, ribbon: LuAward };

// Card de vidro vinho com o resultado do evento: a premiação (sem pódio nem posição)
const ResultCard = () => (
  <div className={styles.card}>
    <header className={styles.header}>
      <LandingMascot className={styles.mascot} />
      <span className={styles.title}>{RESULTS_EVENT.name}</span>
    </header>

    <div className={styles.chips}>
      <span className={`${styles.chip} ${styles.chipDone}`}>
        <LuCheck /> Evento encerrado
      </span>
      <span className={styles.chip}>
        <LuRuler /> Escala 0 a {RESULTS_EVENT.scaleMax}
      </span>
      <span className={styles.chip}>
        <LuUsers /> {RESULTS_EVENT.evaluators} avaliadores
      </span>
    </div>

    <ul className={styles.awards}>
      {RESULTS_AWARDS.map((award) => {
        const Icon = AWARD_ICON[award.icon];
        return (
          <li key={award.name} className={styles.award}>
            <span className={styles.awardIcon}>
              <Icon />
            </span>
            <span className={styles.awardText}>
              <span className={styles.awardName}>{award.name}</span>
              <span className={styles.awardProjects}>{award.projects.join(" · ")}</span>
            </span>
          </li>
        );
      })}
    </ul>
  </div>
);

export default ResultCard;
