import React from "react";
import {
  LuPlus,
  LuLayers,
  LuFilePlus,
  LuFolderPlus,
  LuFileText,
  LuFileUp,
} from "react-icons/lu";
import { TbCube } from "react-icons/tb";
import FloatingVerticalActionToolbar from "@/shared/components/overlay/toolbar/FloatingVerticalActionToolbar";
import type { FloatingToolbarAction } from "@/shared/components/overlay/toolbar/FloatingVerticalActionToolbar";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useEventManagementPermissions } from "@/features/events/hooks/useEventManagementPermissions";
import { eventResourceActionDropdownOptions } from "@/features/events/constants/eventResourceActionDropdown.options";
import { EditResourceTabType } from "@/features/events/constants/editResourceTab.options";
import { useEditEventCreateForm } from "@/features/events/subfeatures/edit/contexts/EditEventCreateFormContext";
import type { CreateEventFormInitialMode } from "@/features/events/subfeatures/edit/contexts/EditEventCreateFormContext";
import { useGenerateReportAction } from "@/features/events/hooks/useGenerateReportAction";
import type { ResourceActionsRendererProps } from "./types";

// Resolve as mesmas ações de ResourceActionsRenderer, só que como dados
// (ícone + label + onClick) em vez de JSX — formato que
// FloatingVerticalActionToolbar consegue empilhar como botões icon-only em
// mobile. Qualquer aba nova precisa de 1 branch aqui igual precisa em
// ResourceActionsRenderer (mesma divisão de responsabilidade, versão mobile).
// Submenus do desktop (ex: "Criar Recurso" -> tipo de recurso) viram itens
// separados na pilha em vez de um dropdown aninhado — mais direto ao toque e
// a lista de opções é pequena o bastante (4 tipos) pra não pesar a pilha.
const ResourceMobileActionsToolbar: React.FC<ResourceActionsRendererProps> = ({
  activeTab,
  onCreateResource,
  onAddDisciplineTemplates,
  onImportResources,
}) => {
  const { currentEvent } = useCurrentEditEvent();
  const { canManageResources, canManageForms } = useEventManagementPermissions(
    currentEvent?.event,
  );
  const { open: openCreateForm } = useEditEventCreateForm();
  const generateReportAction = useGenerateReportAction();

  const actions = getMobileResourceActions(activeTab, {
    canManageResources,
    canManageForms,
    onCreateResource,
    onAddDisciplineTemplates,
    onImportResources,
    openCreateForm,
    generateReportAction,
  });

  return (
    <FloatingVerticalActionToolbar
      actions={actions}
      triggerScheme={"white"}
      triggerVariant={"filled"}
      triggerLabel="Ações do recurso"
    />
  );
};

function getMobileResourceActions(
  activeTab: EditResourceTabType,
  handlers: {
    canManageResources: boolean;
    canManageForms: boolean;
    onCreateResource: ResourceActionsRendererProps["onCreateResource"];
    onAddDisciplineTemplates?: () => void;
    onImportResources?: ResourceActionsRendererProps["onImportResources"];
    openCreateForm: (mode: CreateEventFormInitialMode) => void;
    generateReportAction: { label: string; onClick: () => void } | null;
  },
): FloatingToolbarAction[] {
  const {
    canManageResources,
    canManageForms,
    onCreateResource,
    onAddDisciplineTemplates,
    onImportResources,
    openCreateForm,
    generateReportAction,
  } = handlers;

  if (activeTab === "overview") {
    if (!canManageResources) return [];
    return eventResourceActionDropdownOptions
      .filter((opt) => opt.value !== "form" || canManageForms)
      .map((opt) => ({
      value: `create-${opt.value}`,
      label: `Criar ${opt.label}`,
      icon: opt.icon ?? LuPlus,
      onClick: () => onCreateResource(opt.value),
      scheme: "primary" as const,
    }));
  }

  if (activeTab === "projects") {
    if (!canManageResources) return [];
    return [
      {
        value: "import-projects",
        label: "Importar CSV",
        icon: LuFileUp,
        scheme: "white" as const,
        onClick: () => onImportResources?.("projects"),
      },
      {
        value: "create-project",
        label: "Criar Projeto",
        icon: LuFolderPlus,
        onClick: () => onCreateResource("project"),
        scheme: "primary" as const,
      },
    ];
  }

  if (activeTab === "disciplines") {
    if (!canManageResources) return [];
    return [
      {
        value: "add-discipline-templates",
        label: "Adicionar templates",
        icon: LuLayers,
        scheme: "white" as const,
        onClick: () => onAddDisciplineTemplates?.(),
      },
      {
        value: "import-disciplines",
        label: "Importar CSV",
        icon: LuFileUp,
        scheme: "white" as const,
        onClick: () => onImportResources?.("disciplines"),
      },
      {
        value: "create-discipline",
        label: "Nova Disciplina",
        icon: LuPlus,
        onClick: () => onCreateResource("discipline"),
        scheme: "primary" as const,
      },
    ];
  }

  if (activeTab === "forms") {
    if (!canManageForms) return [];
    return [
      {
        value: "create-form-blank",
        label: "Novo formulário em branco",
        icon: LuFilePlus,
        onClick: () => openCreateForm("blank"),
        scheme: "primary" as const,
      },
      {
        value: "create-form-template",
        label: "Novo a partir de um template",
        icon: TbCube,
        onClick: () => openCreateForm("template"),
        scheme: "white" as const,
      },
    ];
  }

  if (activeTab === "reports") {
    if (!generateReportAction) return [];
    return [
      {
        value: "generate-report",
        label: generateReportAction.label,
        icon: LuFileText,
        onClick: generateReportAction.onClick,
        scheme: "primary" as const,
      },
    ];
  }

  // Avaliações ainda sem página própria.
  return [];
}

export default ResourceMobileActionsToolbar;
