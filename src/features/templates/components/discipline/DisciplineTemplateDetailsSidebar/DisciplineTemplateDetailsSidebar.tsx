import React from "react";
import { LuEye } from "react-icons/lu";
import RetractableSidebar from "@/shared/components/overlay/sidebar/RetractableSidebar";
import DisciplineTemplateDetailsContent from "./DisciplineTemplateDetailsContent";
import { DisciplineTemplateDetailsSidebarProps } from "./types";

// Sem footer (só leitura, nada pra confirmar/salvar) — RetractableSidebar já
// lida com a ausência de `footer` sozinho. Sem `contained`/`mode` — esse
// painel vive numa página roteada de verdade (DisciplineTemplatesPage), não
// dentro de um FloatingPanelContent com position:relative (diferente de
// EditDisciplinePanelSidebar, que fica dentro de um FloatingPanelWrapper) —
// cai no modo padrão (DefaultDrawer, portal pro body), que não depende de
// nenhum ancestral posicionado.
const DisciplineTemplateDetailsSidebar: React.FC<
  DisciplineTemplateDetailsSidebarProps
> = ({ open, onClose, template }) => {
  return (
    <RetractableSidebar
      open={open}
      onClose={onClose}
      size="sm"
      title={template?.name ?? "Detalhes do template"}
      subtitle="Informações do template de disciplina"
      icon={LuEye}
      mode={"push"}
    >
      {template && <DisciplineTemplateDetailsContent template={template} />}
    </RetractableSidebar>
  );
};

export default DisciplineTemplateDetailsSidebar;
