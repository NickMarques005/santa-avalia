import React from "react";
import clsx from "clsx";
import styles from "./DisciplinePillsList.module.scss";
import { DisciplinePillsListProps } from "./types";
import PillDisciplineRemovableCard from "@/features/disciplines/components/_cards/PillDisciplineRemovableCard";

const DisciplinePillsList: React.FC<DisciplinePillsListProps> = ({
  disciplines,
  className,
  onRemove,
}) => {
  return (
    <div className={clsx(styles.listWrapper, className)} role="list">
      {disciplines.map((discipline) => (
        <PillDisciplineRemovableCard
          key={discipline.id}
          discipline={discipline}
          onRemove={onRemove}
        />
      ))}
    </div>
  );
};

export default React.memo(DisciplinePillsList);
