import { CSSProperties } from "react";
import { LuList, LuSettings, LuX } from "react-icons/lu";
import styles from "./ScoringScene.module.scss";
import QuestionList from "../../components/QuestionList";
import { SCORING_MOCK } from "../../../../constants/formsIllustrationMocks";

const { title, maxGrade, total, criteria, autoDistribute, result, rubric } = SCORING_MOCK;

// Peso de cada critério (e ordem, para escalonar) nas variáveis da linha
const weightVars = (weight: number, index: number) => ({ "--w": `${weight}%`, "--i": index }) as CSSProperties;

// Pesos: o builder escurece sob o painel "Critérios e Pesos" (barra segmentada,
// sliders e nota calculada) e a rubrica de Inovação entra por cima
const ScoringScene = () => (
  <>
    <QuestionList />
    <span className={styles.dim} />

    <div className={styles.panel}>
      <span className={styles.title}>{title}</span>
      <span className={styles.close}>
        <LuX />
      </span>
      <span className={styles.maxGrade}>{maxGrade}</span>

      <div className={styles.segments}>
        {criteria.map((criterion, index) => (
          <span key={criterion.name} className={styles.segment} style={weightVars(criterion.weight, index)}>
            {criterion.name}
            <strong className={styles.segmentWeight}>{criterion.weight}%</strong>
          </span>
        ))}
      </div>
      <span className={styles.total}>{total}</span>

      <div className={styles.rows}>
        {criteria.map((criterion, index) => (
          <div key={criterion.name} className={styles.row} style={weightVars(criterion.weight, index)}>
            <span className={styles.rowName}>{criterion.name}</span>
            <span className={styles.track}>
              <span className={styles.fill}>
                <i className={styles.thumb} />
              </span>
            </span>
            <span className={styles.percent}>{criterion.weight}%</span>
            <span className={styles.points}>{criterion.points}</span>
          </div>
        ))}
      </div>

      <div className={styles.auto}>
        <LuSettings className={styles.autoIcon} />
        {autoDistribute}
        <span className={styles.toggle} />
      </div>

      <div className={styles.result}>
        <span className={styles.resultLabel}>{result.label}</span>
        <span className={styles.resultValue}>
          {/* O número é desenhado por contadores CSS, para poder contar até a nota */}
          <span className={styles.count} style={{ "--grade-tenths": result.tenths } as CSSProperties} />
          <span className={styles.resultMax}>/ {result.max}</span>
        </span>
      </div>
    </div>

    <div className={styles.rubric}>
      <span className={styles.rubricHeader}>
        <LuList className={styles.rubricIcon} />
        {rubric.title}
      </span>
      {rubric.levels.map((level) => (
        <span key={level.name} className={`${styles.level} ${level.active ? styles.levelActive : ""}`}>
          {level.active && <i className={styles.levelDot} />}
          <span className={styles.levelName}>{level.name}</span>
          <span className={styles.levelRange}>{level.range}</span>
        </span>
      ))}
    </div>
  </>
);

export default ScoringScene;
