import React from "react";
import {
  LuPlus,
  LuDownload,
  LuUpload,
  LuLayers,
  LuFilePlus,
  LuFolderPlus,
  LuFileText,
} from "react-icons/lu";
import { TbCube } from "react-icons/tb";
import FloatingVerticalActionToolbar from "@/shared/components/overlay/toolbar/FloatingVerticalActionToolbar";
import type { FloatingToolbarAction } from "@/shared/components/overlay/toolbar/FloatingVerticalActionToolbar";
import { useCurrentEditEvent } from "@/features/events/contexts/edit/CurrentEditEventContext";
import { useEventManagementPermissions } from "@/features/events/hooks/useEventManagementPermissions";
import { eventResourceActionDropdownOptions } from "@/features/events/constants/eventResourceActionDropdown.options";
import { EditResourceTabType } from "@/features/events/constants/editResourceTab.options";
import { useEditEventCreateForm } from "@/features/events/contexts/edit/EditEventCreateFormContext";
import type { CreateEventFormInitialMode } from "@/features/events/contexts/edit/EditEventCreateFormContext";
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
}) => {
  const { currentEvent } = useCurrentEditEvent();
  const { canManageResources } = useEventManagementPermissions(
    currentEvent?.event,
  );
  const { open: openCreateForm } = useEditEventCreateForm();
  const generateReportAction = useGenerateReportAction();

  const actions = getMobileResourceActions(activeTab, {
    canManageResources,
    onCreateResource,
    onAddDisciplineTemplates,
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
    onCreateResource: ResourceActionsRendererProps["onCreateResource"];
    onAddDisciplineTemplates?: () => void;
    openCreateForm: (mode: CreateEventFormInitialMode) => void;
    generateReportAction: { label: string; onClick: () => void } | null;
  },
): FloatingToolbarAction[] {
  const {
    canManageResources,
    onCreateResource,
    onAddDisciplineTemplates,
    openCreateForm,
    generateReportAction,
  } = handlers;

  if (activeTab === "overview") {
    return [
      ...(canManageResources
        ? [
            ...eventResourceActionDropdownOptions.map((opt) => ({
              value: `create-${opt.value}`,
              label: `Criar ${opt.label}`,
              icon: opt.icon ?? LuPlus,
              onClick: () => onCreateResource(opt.value),
              scheme: "primary" as const,
            })),
            {
              value: "import-overview",
              label: "Importar",
              icon: LuUpload,
              onClick: () => console.log("importar recursos"),
              scheme: "white" as const,
            },
          ]
        : []),
      {
        value: "export-overview",
        label: "Exportar",
        icon: LuDownload,
        scheme: "white" as const,
        onClick: () => console.log("exportar recursos"),
      },
    ];
  }

  if (activeTab === "projects") {
    return [
      {
        value: "export-projects",
        label: "Exportar",
        icon: LuDownload,
        scheme: "white" as const,
        onClick: () => console.log("exportar projetos"),
      },
      ...(canManageResources
        ? [
            {
              value: "create-project",
              label: "Criar Projeto",
              icon: LuFolderPlus,
              onClick: () => onCreateResource("project"),
              scheme: "primary" as const,
            },
          ]
        : []),
    ];
  }

  if (activeTab === "disciplines") {
    if (!canManageResources) return [];
    return [
      {
        value: "import-disciplines",
        label: "Importar",
        icon: LuUpload,
        scheme: "white" as const,
        onClick: () => console.log("importar disciplinas"),
      },
      {
        value: "add-discipline-templates",
        label: "Adicionar templates",
        icon: LuLayers,
        scheme: "white" as const,
        onClick: () => onAddDisciplineTemplates?.(),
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
    if (!canManageResources) return [];
    return [
      {
        value: "import-forms",
        label: "Importar",
        icon: LuUpload,
        scheme: "white" as const,
        onClick: () => console.log("importar formulários"),
      },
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
