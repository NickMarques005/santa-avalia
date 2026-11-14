import React from "react";
import clsx from "clsx";
import RequirementsProgressRing from "./components/RequirementsProgressRing";
import RequirementGroup from "./components/RequirementGroup";
import { usePresentationResourceRequirements } from "./hooks/usePresentationResourceRequirements";
import { useScrollToSection } from "./hooks/useScrollToSection";
import type { PresentationResourceRequirementsProps } from "./types";
import styles from "./PresentationResourceRequirements.module.scss";

// Resumo de Recursos: progresso dos obrigatórios para iniciar + estado dos complementares. Cada item leva à seção.
const PresentationResourceRequirements: React.FC<PresentationResourceRequirementsProps> = ({ presentation, projects, canManage }) => {
  const { summary, required, complementary } = usePresentationResourceRequirements(presentation, projects, canManage);
  const scrollToSection = useScrollToSection();

  return (
    <div className={styles.card}>
      <div className={styles.summary} aria-live="polite">
        <RequirementsProgressRing done={summary.done} total={summary.total} tone={summary.tone} />
        <div className={styles.summaryText}>
          <p className={clsx(styles.title, styles[summary.tone])}>{summary.title}</p>
          <p className={styles.description}>{summary.description}</p>
        </div>
      </div>

      <RequirementGroup title="Obrigatórios" items={required} onSelect={scrollToSection} className={styles.group} />
      <RequirementGroup title="Complementares" items={complementary} onSelect={scrollToSection} className={styles.group} />
    </div>
  );
};

export default PresentationResourceRequirements;
