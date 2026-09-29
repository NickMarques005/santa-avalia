import React from "react";
import EditDisciplineTemplateSidebarContent from "./EditDisciplineTemplateSidebarContent";
import { EditDisciplineTemplateSidebarProps } from "./types";

// Sem `contained`/`mode` — mesma razão do DisciplineTemplateDetailsSidebar:
// vive numa página roteada de verdade, sem ancestral position:relative.
// `key={template.id}` garante form fresco se o usuário abrir "Editar" de um
// template diferente sem fechar o anterior primeiro.
const EditDisciplineTemplateSidebar: React.FC<
  EditDisciplineTemplateSidebarProps
> = ({ open, onClose, template }) => {
  return (
    <>
      {template && (
        <EditDisciplineTemplateSidebarContent
          key={template.id}
          template={template}
          isOpen={open}
          onClose={onClose}
        />
      )}
    </>
  );
};

export default EditDisciplineTemplateSidebar;
