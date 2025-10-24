import React from "react";
import styles from "../EditResourcePage.module.scss";

const EditReportResourcePage: React.FC = () => {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h2 className={styles.title}>Relatórios</h2>
        <p className={styles.description}>
          Gerencie os relatórios vinculados a este evento.
        </p>
      </div>
    </div>
  );
};

export default EditReportResourcePage;