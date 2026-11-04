import React, { useState } from "react";
import clsx from "clsx";
import { LuChevronDown } from "react-icons/lu";
import styles from "./ReportPanelStep.module.scss";
import type { ReportPanelStepProps } from "./types";

// Cartão numerado de cada passo do formulário de geração ("1. Tipo de
// relatório", "2. Filtro de origem", ...). O passo opcional (Aparência) vira
// um cabeçalho recolhível.
const ReportPanelStep: React.FC<ReportPanelStepProps> = ({
  step,
  id,
  active = false,
  locked = false,
  title,
  description,
  optional = false,
  collapsible = false,
  defaultExpanded = true,
  headerRight,
  children,
}) => {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const isOpen = !locked && (!collapsible || expanded);

  const headings = (
    <div className={styles.headings}>
      <h3 className={styles.title}>
        {step}. {title}
        {optional && <span className={styles.optional}> (opcional)</span>}
      </h3>
      {description && <p className={styles.description}>{description}</p>}
    </div>
  );

  return (
    <section id={id} className={clsx(styles.step, active && styles.stepActive, locked && styles.stepLocked)}>
      {collapsible ? (
        <button
          type="button"
          className={clsx(styles.header, styles.headerButton)}
          onClick={() => setExpanded((current) => !current)}
          aria-expanded={expanded}
        >
          {headings}
          <LuChevronDown
            size={18}
            className={clsx(styles.chevron, expanded && styles.chevronOpen)}
            aria-hidden="true"
          />
        </button>
      ) : (
        <header className={styles.header}>
          {headings}
          {headerRight}
        </header>
      )}

      {isOpen && <div className={styles.body}>{children}</div>}
    </section>
  );
};

export default ReportPanelStep;
