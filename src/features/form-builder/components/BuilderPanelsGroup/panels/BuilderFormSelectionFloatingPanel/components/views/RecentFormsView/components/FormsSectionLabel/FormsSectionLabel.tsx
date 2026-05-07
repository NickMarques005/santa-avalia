import React from "react";
import styles from "./FormsSectionLabel.module.scss";
import { FormsSectionLabelProps } from "./types";

const FormsSectionLabel: React.FC<FormsSectionLabelProps> = ({ label, count }) => {
  return (
    <div className={styles.label}>
      <h3 className={styles.text}>{label}</h3>
      <span className={styles.count}>({count})</span>
    </div>
  );
};

export default FormsSectionLabel;