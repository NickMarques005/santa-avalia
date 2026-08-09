import React from "react";
import {
  LuPlus,
  LuDownload,
  LuUpload,
  LuLayers,
  LuFilePlus,
  LuLayoutTemplate,
} from "react-icons/lu";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import Button from "@/shared/components/controls/toggle/button/Button";
import {
  eventResourceActionDropdownOptions,
  EventResourceActionType,
} from "@/shared/constants/options/dropdown/event/eventResourceActionDropdown.options";
import { EditResourceTabType } from "@/shared/constants/options/tabs/event/editResourceTab.options";

interface ResourceActionsRendererProps {
  activeTab: EditResourceTabType;
  onCreateResource: (resourceType: EventResourceActionType) => void;
}

const newFormOptions = [
  { label: "Em branco", value: "blank", icon: LuFilePlus },
  {
    label: "A partir de um template",
    value: "template",
    icon: LuLayoutTemplate,
  },
];

// Renderiza as ações do header (botões à direita do título) de acordo com
// a aba de recurso ativa. Extraído de EditEventResourcesStructure para essa
// não crescer a cada nova página de recurso implementada — cada aba nova só
// precisa de um branch aqui, não mais mexer no arquivo da estrutura.
const ResourceActionsRenderer: React.FC<ResourceActionsRendererProps> = ({
  activeTab,
  onCreateResource,
}) => {
  if (activeTab === "overview") {
    return (
      <>
        <ActionDropdown
          label="Criar Recurso"
          icon={LuPlus}
          iconSize={18}
          buttonVariant="filled"
          buttonScheme="action"
          actions={eventResourceActionDropdownOptions}
          onSelect={onCreateResource}
          ariaLabel="Criar novo recurso do evento"
        />
        <Button
          variant="outline"
          scheme="neutral"
          leftIcon={LuUpload}
          onClick={() => console.log("importar recursos")}
        >
          Importar
        </Button>
        <Button
          variant="outline"
          scheme="neutral"
          leftIcon={LuDownload}
          onClick={() => console.log("exportar recursos")}
        >
          Exportar
        </Button>
      </>
    );
  }

  if (activeTab === "projects") {
    return (
      <>
        <Button
          variant="outline"
          scheme="neutral"
          leftIcon={LuDownload}
          onClick={() => console.log("exportar projetos")}
        >
          Exportar
        </Button>
        <Button
          variant="filled"
          scheme="primary"
          leftIcon={LuPlus}
          onClick={() => onCreateResource("project")}
        >
          Criar Projeto
        </Button>
      </>
    );
  }

  if (activeTab === "disciplines") {
    return (
      <>
        <Button
          variant="outline"
          scheme="neutral"
          leftIcon={LuUpload}
          onClick={() => console.log("importar disciplinas")}
        >
          Importar
        </Button>
        <Button
          variant="outline"
          scheme="neutral"
          leftIcon={LuLayers}
          onClick={() => console.log("adicionar templates de disciplina")}
        >
          Adicionar templates
        </Button>
        <Button
          variant="filled"
          scheme="primary"
          leftIcon={LuPlus}
          onClick={() => onCreateResource("discipline")}
        >
          Nova Disciplina
        </Button>
      </>
    );
  }

  if (activeTab === "forms") {
    return (
      <>
        <Button
          variant="outline"
          scheme="neutral"
          leftIcon={LuUpload}
          onClick={() => console.log("importar formulários")}
        >
          Importar
        </Button>
        <ActionDropdown
          label="Novo formulário"
          icon={LuPlus}
          iconSize={18}
          buttonVariant="filled"
          buttonScheme="primary"
          actions={newFormOptions}
          onSelect={(value) => console.log("criar formulário", value)}
          ariaLabel="Criar novo formulário"
        />
      </>
    );
  }

  // Avaliações / Relatórios ainda sem página própria.
  return null;
};

export default ResourceActionsRenderer;
