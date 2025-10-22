import React from "react";
import EmptyListFallback from "@/shared/components/fallback/EmptyListFallback";

const EmptyDisciplineTemplateFallback: React.FC = () => {
  return <EmptyListFallback iconName="TbSchoolOff" message="Nenhum template de disciplina encontrado." />;
};

export default EmptyDisciplineTemplateFallback;
