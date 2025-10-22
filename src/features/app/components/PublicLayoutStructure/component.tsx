import React from "react";
import styles from "./PublicLayoutStructure.module.scss";
import { PublicLayoutStructureProps } from "./types";

const PublicLayoutStructure: React.FC<PublicLayoutStructureProps> = ({ children, className }) => {
  return (
    <div className={`${styles.content} ${className ?? ""}`}>
      <section className={styles.container}>{children}</section>
    </div>
  );
};

export default PublicLayoutStructure;