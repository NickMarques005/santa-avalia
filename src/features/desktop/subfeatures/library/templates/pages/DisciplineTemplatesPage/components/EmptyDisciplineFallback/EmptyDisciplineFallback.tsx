import React from "react";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { TbSchoolOff } from "react-icons/tb";

const EmptyDisciplineFallback: React.FC = () => {
  return (
    <EmptyStateFallback
      icon={<TbSchoolOff />}
      title="Nenhum template de disciplina encontrado."
      size="small"
      variant="minimal"
    />
  );
};

export default EmptyDisciplineFallback;
