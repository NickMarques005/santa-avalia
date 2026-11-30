import React, { useRef, useState } from "react";
import {
  LuPlus,
  LuLayers,
  LuFilePlus,
  LuFileText,
  LuFileUp,
} from "react-icons/lu";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import Button from "@/shared/components/controls/toggle/button/Button";
import EventPermissionGate from "@/features/events/subfeatures/edit/components/EventPermissionGate";
import type { EventResourceActionType } from "@/features/events/constants/eventResourceActionDropdown.options";
import { useEditEventCreateForm } from "@/features/events/subfeatures/edit/contexts/EditEventCreateFormContext";
import type { CreateEventFormInitialMode } from "@/features/events/subfeatures/edit/contexts/EditEventCreateFormContext";
import { useGenerateReportAction } from "@/features/events/hooks/useGenerateReportAction";
import { TbCube } from "react-icons/tb";
import CreateResourceTypePopover from "../CreateResourceTypePopover";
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
  onImportResources,
}) => {
  const { open: openCreateForm } = useEditEventCreateForm();
  const [isCreatePopoverOpen, setIsCreatePopoverOpen] = useState(false);
  const createTriggerRef = useRef<HTMLButtonElement>(null);
  const generateReportAction = useGenerateReportAction();

  const handleSelectResourceType = (type: EventResourceActionType) => {
    setIsCreatePopoverOpen(false);
    onCreateResource(type);
  };

  if (activeTab === "overview") {
    return (
      <>
        <EventPermissionGate require="canManageResources">
          <Button
            ref={createTriggerRef}
            variant="filled"
            scheme="action"
            leftIcon={LuPlus}
            aria-label="Criar novo recurso do evento"
            aria-haspopup="dialog"
            aria-expanded={isCreatePopoverOpen}
            onClick={() => setIsCreatePopoverOpen((prev) => !prev)}
          >
            Criar Recurso
          </Button>
          <CreateResourceTypePopover
            isOpen={isCreatePopoverOpen}
            onClose={() => setIsCreatePopoverOpen(false)}
            triggerRef={createTriggerRef}
            onSelect={handleSelectResourceType}
          />
        </EventPermissionGate>
      </>
    );
  }

  if (activeTab === "projects") {
    return (
      <EventPermissionGate require="canManageResources">
        <Button
          variant="outline"
          scheme="neutral"
          leftIcon={LuFileUp}
          onClick={() => onImportResources?.("projects")}
        >
          Importar CSV
        </Button>
        <Button
          variant="filled"
          scheme="primary"
          leftIcon={LuPlus}
          onClick={() => onCreateResource("project")}
        >
          Criar Projeto
        </Button>
      </EventPermissionGate>
    );
  }

  if (activeTab === "disciplines") {
    return (
      <EventPermissionGate require="canManageResources">
        <Button
          variant="outline"
          scheme="neutral"
          leftIcon={LuLayers}
          onClick={onAddDisciplineTemplates}
        >
          Adicionar templates
        </Button>
        <Button
          variant="outline"
          scheme="neutral"
          leftIcon={LuFileUp}
          onClick={() => onImportResources?.("disciplines")}
        >
          Importar CSV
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

  if (activeTab === "reports") {
    if (!generateReportAction) return null;
    return (
      <Button
        variant="filled"
        scheme="primary"
        leftIcon={LuFileText}
        onClick={generateReportAction.onClick}
      >
        {generateReportAction.label}
      </Button>
    );
  }

  // Avaliações ainda sem página própria.
  return null;
};

export default ResourceActionsRenderer;
