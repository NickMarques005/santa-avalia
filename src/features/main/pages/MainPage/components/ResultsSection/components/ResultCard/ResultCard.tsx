import { LuCheck, LuCrown, LuRuler, LuUsers } from "react-icons/lu";
import styles from "./ResultCard.module.scss";
import LandingMascot from "../../../LandingMascot";
import { RESULTS_EVENT, RESULTS_RANKING } from "../../constants/resultsData";
import { formatGrade } from "../../helpers/ranking";

// Pódio na ordem visual: 2º, 1º, 3º
const [first, second, third, ...rest] = RESULTS_RANKING;
const PODIUM = [second, first, third];

// Card de vidro vinho com o resultado do evento: pódio e o restante da lista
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

    <div className={styles.podium}>
      {PODIUM.map((project) => {
        const isFirst = project.position === 1;
        return (
          <div key={project.name} className={`${styles.place} ${isFirst ? styles.placeFirst : ""}`}>
            <span className={styles.placeName}>{project.name}</span>
            <span className={styles.placeGrade}>{formatGrade(project.grade)}</span>
            {isFirst && <LuCrown className={styles.crown} />}
            <span className={styles.step}>{project.position}º</span>
          </div>
        );
      })}
    </div>

    <ol className={styles.rest}>
      {rest.map((project) => (
        <li key={project.name} className={styles.restRow}>
          <span className={styles.restPosition}>{project.position}º</span>
          <span className={styles.restName}>{project.name}</span>
          <span>{formatGrade(project.grade)}</span>
        </li>
      ))}
    </ol>
  </div>
);

export default ResultCard;
