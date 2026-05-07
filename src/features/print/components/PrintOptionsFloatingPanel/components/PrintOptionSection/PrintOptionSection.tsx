import React from "react";
import styles from "./PrintOptionSection.module.scss";
import { PrintOptionSectionProps } from "./types";

const PrintOptionSection: React.FC<PrintOptionSectionProps> = ({ title, children }) => {
  return (
    <section className={styles.section}>
      <h3 className={styles.sectionTitle}>{title}</h3>
      <div className={styles.content}>{children}</div>
    </section>
  );
};

export default PrintOptionSection;