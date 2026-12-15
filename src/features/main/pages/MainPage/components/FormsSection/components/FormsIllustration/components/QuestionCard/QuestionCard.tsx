import { CSSProperties, ReactNode } from "react";
import { LuCheck, LuGrip } from "react-icons/lu";
import styles from "./QuestionCard.module.scss";
import { BuilderQuestionMock } from "../../../../constants/formsIllustrationMocks";

interface QuestionCardProps {
  question: BuilderQuestionMock;
  selected?: boolean;
  compact?: boolean;
  className?: string;
  style?: CSSProperties;
  // Logo depois do nome (ex.: o cursor de texto de quem está editando)
  nameSuffix?: ReactNode;
  // Sobreposto ao card (ex.: o badge de quem está editando)
  children?: ReactNode;
}

const range = (min: number, max: number) => Array.from({ length: max - min + 1 }, (_, index) => min + index);

// Uma questão do builder: escala 0–10, rubrica ou texto curto
const QuestionCard = ({ question, selected = false, compact = false, className, style, nameSuffix, children }: QuestionCardProps) => (
  <div
    className={`${styles.question} ${selected ? styles.selected : ""} ${className ?? ""}`}
    data-selected={selected}
    data-compact={compact}
    style={style}
  >
    <LuGrip className={styles.handle} />
    <span className={styles.questionName}>
      {question.name}
      {nameSuffix}
    </span>
    {selected && (
      <span className={styles.check} data-check>
        <LuCheck />
      </span>
    )}
    {question.kind === "text" ? (
      <span className={styles.textInput}>{question.placeholder}</span>
    ) : question.kind === "scale" ? (
      <span className={styles.scale}>
        {range(question.min, question.max).map((value) => (
          <span key={value} className={styles.scaleBox}>
            {value}
          </span>
        ))}
      </span>
    ) : (
      <span className={styles.rubric}>
        {question.levels.map((level) => (
          <span key={level} className={styles.rubricPill}>
            {level}
          </span>
        ))}
      </span>
    )}
    {children}
  </div>
);

export default QuestionCard;
