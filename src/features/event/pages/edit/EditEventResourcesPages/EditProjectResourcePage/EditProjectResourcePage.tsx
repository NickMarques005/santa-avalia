import React from "react";
import styles from "../EditResourcePage.module.scss";

const EditProjectResourcePage: React.FC = () => {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h2 className={styles.title}>Projetos</h2>
        <p className={styles.description}>
          Gerencie os projetos vinculados a este evento.
        </p>
      </div>
    </div>
  );
};

export default EditProjectResourcePage;