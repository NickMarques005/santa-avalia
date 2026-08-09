import React from "react";
import clsx from "clsx";
import styles from "./FormPaperFallback.module.scss";

interface FormPaperFallbackProps {
  className?: string;
}

const FormPaperFallback: React.FC<FormPaperFallbackProps> = ({ className }) => {
  return (
    <div className={clsx(styles.paper, className)}>
      <div className={styles.paperHeader} />

      <div className={styles.paperBody}>
        <div className={styles.fieldRow}>
          <span className={styles.checkbox} />
          <span className={styles.line} style={{ width: "70%" }} />
        </div>

        <div className={styles.fieldRow}>
          <span className={styles.checkboxFilled} />
          <span className={styles.line} style={{ width: "55%" }} />
        </div>
      </div>
    </div>
  );
};

export default FormPaperFallback;
