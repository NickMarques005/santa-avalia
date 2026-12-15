import { CSSProperties } from "react";
import styles from "./QuestionList.module.scss";
import QuestionCard from "../QuestionCard";
import { BUILDER_QUESTIONS_MOCK } from "../../../../constants/formsIllustrationMocks";

// Questões do formulário na aba Formulário do builder (Edição e Pesos). As
// cenas animam as partes pelos atributos data-selected / data-check
const QuestionList = () => {
  let selectedOrder = 0;

  return (
    <div className={styles.questions}>
      {BUILDER_QUESTIONS_MOCK.map((question) => (
        <QuestionCard
          key={question.name}
          question={question}
          selected={question.selected}
          // Ordem das selecionadas, para as cenas escalonarem
          style={question.selected ? ({ "--i": selectedOrder++ } as CSSProperties) : undefined}
        />
      ))}
    </div>
  );
};

export default QuestionList;
