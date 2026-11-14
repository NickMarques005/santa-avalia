import React from "react";
import clsx from "clsx";
import RequirementItemButton from "../RequirementItemButton";
import type { RequirementGroupProps } from "./types";
import styles from "./RequirementGroup.module.scss";

// Grupo rotulado de itens (Obrigatórios / Complementares); os itens se reorganizam pela largura disponível.
const RequirementGroup: React.FC<RequirementGroupProps> = ({ title, items, onSelect, className }) => (
  <section className={clsx(styles.group, className)} aria-label={title}>
    <h3 className={styles.title}>{title}</h3>
    <ul className={styles.items}>
      {items.map((item) => (
        <li key={item.id}>
          <RequirementItemButton item={item} onSelect={onSelect} />
        </li>
      ))}
    </ul>
  </section>
);

export default RequirementGroup;
