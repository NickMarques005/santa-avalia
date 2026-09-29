import React from "react";
import {
  LuPlus,
  LuDownload,
  LuUpload,
  LuLayers,
  LuFilePlus,
} from "react-icons/lu";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import Button from "@/shared/components/controls/toggle/button/Button";
import EventPermissionGate from "@/features/events/components/EventPermissionGate";
import { eventResourceActionDropdownOptions } from "@/features/events/constants/eventResourceActionDropdown.options";
import { useEditEventCreateForm } from "@/features/events/contexts/edit/EditEventCreateFormContext";
import type { CreateEventFormInitialMode } from "@/features/events/contexts/edit/EditEventCreateFormContext";
import { TbCube } from "react-icons/tb";
import type { ResourceActionsRendererProps } from "./types";

const newFormOptions = [
  { label: "Em branco", value: "blank", icon: LuFilePlus },
  {
    label: "A partir de um template",
    value: "template",
    icon: TbCube,
  },
];

// Renderiza as ações do header (botões à direita do título) de acordo com
// a aba de recurso ativa. Extraído de EditEventResourcesStructure para essa
// não crescer a cada nova página de recurso implementada — cada aba nova só
// precisa de um branch aqui, não mais mexer no arquivo da estrutura.
const ResourceActionsRenderer: React.FC<ResourceActionsRendererProps> = ({
  activeTab,
  onCreateResource,
  onAddDisciplineTemplates,
}) => {
  const { open: openCreateForm } = useEditEventCreateForm();

  if (activeTab === "overview") {
    return (
      <>
        <EventPermissionGate require="canManageResources">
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
        </EventPermissionGate>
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
        <EventPermissionGate require="canManageResources">
          <Button
            variant="filled"
            scheme="primary"
            leftIcon={LuPlus}
            onClick={() => onCreateResource("project")}
          >
            Criar Projeto
          </Button>
        </EventPermissionGate>
      </>
    );
  }

  if (activeTab === "disciplines") {
    return (
      <EventPermissionGate require="canManageResources">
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
          onClick={onAddDisciplineTemplates}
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
      </EventPermissionGate>
    );
  }

  if (activeTab === "forms") {
    return (
      <EventPermissionGate require="canManageResources">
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
          onSelect={(value) =>
            openCreateForm(value as CreateEventFormInitialMode)
          }
          ariaLabel="Criar novo formulário"
        />
      </EventPermissionGate>
    );
  }

  // Avaliações / Relatórios ainda sem página própria.
  return null;
};

export default ResourceActionsRenderer;
