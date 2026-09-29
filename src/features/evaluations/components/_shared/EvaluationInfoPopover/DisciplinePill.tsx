import React from "react";
import { LuBookOpen } from "react-icons/lu";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import { DisciplineItem } from "@/features/disciplines/types/discipline.types";
import styles from "./EvaluationInfoPopover.module.scss";

interface DisciplinePillProps {
  discipline: DisciplineItem;
}

// Pill compacta de disciplina — avatar/ícone + nome, com a descrição (quando
// existir) como tooltip nativo, em vez das pills coloridas por índice de
// antes (cor não tinha relação nenhuma com a disciplina em si).
const DisciplinePill: React.FC<DisciplinePillProps> = ({ discipline }) => {
  const tooltip = discipline.description
    ? `${discipline.name} — ${discipline.description}`
    : discipline.name;

  return (
    <span className={styles.disciplinePill} title={tooltip}>
      <AvatarWrap
        src={discipline.avatarUrl}
        alt={discipline.name}
        icon={LuBookOpen}
        shape="circle"
        size={20}
        scheme="neutral"
        variant="filled"
      />
      <span className={styles.disciplinePillName}>{discipline.name}</span>
    </span>
  );
};

export default DisciplinePill;
