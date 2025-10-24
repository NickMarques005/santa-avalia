import React from "react";
import styles from "../EditResourcePage.module.scss";

const EditDisciplineResourcePage: React.FC = () => {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h2 className={styles.title}>Disciplinas</h2>
        <p className={styles.description}>
          Gerencie as disciplinas vinculadas a este evento.
        </p>
      </div>
    </div>
  );
};

export default EditDisciplineResourcePage;