import { CSSProperties } from "react";
import { LuCheck, LuClock, LuFolder } from "react-icons/lu";
import styles from "./EvaluateScene.module.scss";
import WorkflowPanel from "../../components/WorkflowPanel";
import WorkflowOverlay from "../../components/WorkflowOverlay";
import InitialsAvatar from "../../../../../InitialsAvatar";
import { EVALUATE_MOCK } from "../../../../constants/workflowIllustrationMocks";

const { project, timer, prompt, levels, criteria, partial, final, evaluators } = EVALUATE_MOCK;

// 04 · Avaliar e consolidar: a rubrica preenchida, a nota parcial do avaliador
// e a nota final que consolida os avaliadores, saindo da borda do painel
const EvaluateScene = () => (
  <>
    <WorkflowPanel className={styles.panel}>
      <div className={styles.header}>
        <LuFolder className={styles.headerIcon} />
        <span className={styles.project}>{project}</span>
        <span className={styles.timer}>
          <LuClock />
          {timer}
        </span>
      </div>

      <span className={styles.prompt}>{prompt}</span>

      <div className={styles.rubric}>
        <span className={styles.corner} />
        {levels.map((level) => (
          <span key={level} className={styles.level}>
            {level}
          </span>
        ))}
        {criteria.map((criterion, row) => (
          <div key={criterion.name} className={styles.row}>
            <span className={styles.criterion}>{criterion.name}</span>
            {levels.map((level) => (
              <span key={level} className={styles.cell}>
                <i
                  className={`${styles.radio} ${level === criterion.selected ? styles.radioOn : ""}`}
                  // Ordem em que as marcações aparecem: uma linha por vez
                  style={{ "--i": row } as CSSProperties}
                />
              </span>
            ))}
          </div>
        ))}
      </div>

      <div className={styles.partial}>
        <span className={styles.partialLabel}>Nota parcial</span>
        <span className={styles.partialValue}>{partial.label}</span>
        <span className={styles.partialBar}>
          <span className={styles.partialFill} style={{ width: `${partial.fill * 100}%` }} />
        </span>
      </div>
    </WorkflowPanel>

    <WorkflowOverlay className={styles.finalChip}>
      <span className={styles.evaluators}>
        {evaluators.map((evaluator) => (
          <InitialsAvatar key={evaluator.name} name={evaluator.name} color={evaluator.color} size={61} />
        ))}
      </span>
      <span className={styles.equals}>=</span>
      <span className={styles.finalLabel}>Nota final</span>
      <span className={styles.finalValue}>{final}</span>
      <span className={styles.finalCheck}>
        <LuCheck />
      </span>
    </WorkflowOverlay>
  </>
);

export default EvaluateScene;
