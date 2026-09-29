import React from "react";
import DisciplineFieldsForm from "@/features/disciplines/components/DisciplineFieldsForm";
import { EditDisciplinePanelContentProps } from "./types";

// Conteúdo reutilizável de "configurar uma disciplina" — só os campos, sem
// form/mutation/rodapé próprios. Precisa estar dentro de um form
const EditDisciplinePanelContent: React.FC<EditDisciplinePanelContentProps> = ({
  discipline,
}) => {
  return (
    <DisciplineFieldsForm
      disciplineId={discipline.id}
      initialAvatarUrl={discipline.avatarUrl ?? discipline.image?.url ?? null}
      initialImageId={discipline.image?.imageId ?? null}
    />
  );
};

export default EditDisciplinePanelContent;
