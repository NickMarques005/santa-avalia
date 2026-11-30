import React from "react";
import { TbClock } from "react-icons/tb";
import type { OccurrenceEvaluationGroup } from "@/features/events/types/event.live.evaluation.types";
import SiblingSessionCompactCard from "./components/SiblingSessionCompactCard";
import styles from "./SiblingsSection.module.scss";

interface SiblingsSectionProps {
  siblingGroups: OccurrenceEvaluationGroup[];
  onSelect: (sessionId: string) => void;
}

// "Sessões da mesma etapa" — outras ocorrências do mesmo dia, excluindo a
// atual (o grouping já filtra isso antes de chegar aqui).
const SiblingsSection: React.FC<SiblingsSectionProps> = ({
  siblingGroups,
  onSelect,
}) => {
  if (siblingGroups.length === 0) return null;

  return (
    <div className={styles.section}>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>
          <TbClock size={16} />
          Sessões da mesma etapa
        </h2>
      </div>

      <ul className={styles.list}>
        {siblingGroups.map((sibling) => (
          <li key={sibling.occurrence.id}>
            <SiblingSessionCompactCard
              sibling={sibling}
              onClick={() => onSelect(sibling.occurrence.id)}
            />
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SiblingsSection;
