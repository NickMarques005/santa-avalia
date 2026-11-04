import React from "react";
import styles from "./FilterSheet.module.scss";

const FilterSheetSection: React.FC<{ title: string; children: React.ReactNode }> = ({
  title,
  children,
}) => (
  <section className={styles.section}>
    <span className={styles.sectionTitle}>{title}</span>
    {children}
  </section>
);

export default FilterSheetSection;
