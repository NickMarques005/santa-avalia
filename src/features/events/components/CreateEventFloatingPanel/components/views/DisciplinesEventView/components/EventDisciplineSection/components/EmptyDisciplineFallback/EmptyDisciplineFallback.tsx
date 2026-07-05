import React from "react";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { TbSchool } from "react-icons/tb";

const EmptyDisciplineFallback: React.FC = () => {
  return (
    <EmptyStateFallback
      icon={<TbSchool size={28} />}
      title="Nenhuma disciplina adicionada"
      description="Adicione disciplinas usando o campo acima para associá-las ao evento."
      size="small"
      variant="minimal"
    />
  );
};

export default EmptyDisciplineFallback;
