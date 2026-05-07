import React from "react";
import EmptyListFallback from "@/shared/components/feedback/empty-state/EmptyListFallback";
import { TbSchoolOff } from "react-icons/tb";

const EmptyDisciplineTemplateFallback: React.FC = () => {
  return (
    <EmptyListFallback
      icon={TbSchoolOff}
      message="Nenhum template de disciplina encontrado."
    />
  );
};

export default EmptyDisciplineTemplateFallback;
