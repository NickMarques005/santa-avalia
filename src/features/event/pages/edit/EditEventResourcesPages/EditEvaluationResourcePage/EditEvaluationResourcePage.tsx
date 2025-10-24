import React from "react";
import styles from "../EditResourcePage.module.scss";

const EditEvaluationResourcePage: React.FC = () => {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h2 className={styles.title}>Avaliações</h2>
        <p className={styles.description}>
          Gerencie as avaliações vinculadas a este evento.
        </p>
      </div>
    </div>
  );
};

export default EditEvaluationResourcePage;