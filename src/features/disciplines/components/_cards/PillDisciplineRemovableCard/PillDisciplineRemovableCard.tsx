import React from "react";
import { PillDisciplineRemovableCardProps } from "./types";
import { FaGraduationCap } from "react-icons/fa6";
import PillRemovableCard from "../../../../../shared/components/display/card/_pill/PillRemovableCard";

const PillDisciplineRemovableCard: React.FC<
  PillDisciplineRemovableCardProps
> = ({ discipline, onRemove, className }) => {
  return (
    <PillRemovableCard
      id={discipline.id}
      name={discipline.name}
      description={discipline.description}
      avatarUrl={discipline.avatarUrl}
      fallbackIcon={FaGraduationCap}
      iconBg="#be123c"
      onRemove={onRemove ? () => onRemove(discipline) : undefined}
      ariaLabel={`Remover ${discipline.name}`}
      className={className}
    />
  );
};

export default React.memo(PillDisciplineRemovableCard);
