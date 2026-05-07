import React from "react";
import styles from "./EmptyDisciplineFallback.module.scss";

const EmptyDisciplineFallback: React.FC = () => {
  return (
    <div className={styles.fallback}>
      <h4>Nenhuma disciplina adicionada</h4>
      <p>
        Adicione disciplinas usando o campo acima para associá-las ao evento.
      </p>
    </div>
  );
};

export default EmptyDisciplineFallback;
