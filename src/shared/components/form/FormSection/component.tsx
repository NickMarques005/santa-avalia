import React from "react";
import classNames from "classnames";
import styles from "./FormSection.module.scss";
import { FormSectionProps } from "./types";

const FormSection: React.FC<FormSectionProps> = ({ title, description, children, className }) => (
  <section className={classNames(styles.section, className)}>
    {(title || description) && (
      <header className={styles.header}>
        {title && <h3>{title}</h3>}
        {description && <p className={styles.description}>{description}</p>}
      </header>
    )}
    <div className={styles.content}>{children}</div>
  </section>
);

export default FormSection;