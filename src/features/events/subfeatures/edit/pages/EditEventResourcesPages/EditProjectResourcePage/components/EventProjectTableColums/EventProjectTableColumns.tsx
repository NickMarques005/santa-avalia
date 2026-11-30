import React from "react";
import { GridColDef, GridRenderCellParams } from "@mui/x-data-grid";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import MuiTableCellContent from "@/shared/mui/components/table/MuiTableCellContent/MuiTableCellContent";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import { LuCalendar, LuTriangleAlert } from "react-icons/lu";
import HoverManyInfoIconWrap from "@/shared/components/primitives/icon/HoverManyInfoIconWrap";
import { EditProjectItem } from "@/features/events/subfeatures/edit/types/project/edit-project.types";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import ObjectPresenceBadge from "@/shared/components/collaboration/ObjectPresenceBadge";
import { useResourcesCollaboration } from "@/features/events/subfeatures/edit/contexts/ResourcesCollaborationContext";
import { formatDateCompactLabel } from "@/shared/utils/date/formatDate";
import {
  getProjectItemActions,
  handleProjectItemAction,
  ProjectItemActionHandlers,
} from "../../constants/projectItem.actions";
import styles from "./EventProjectTableColumns.module.scss";
import { getProjectStatusBadge } from "../../constants/projectStatusBadge.config";
import { FaRegFolderOpen } from "react-icons/fa6";

// Componente próprio (não uma função anônima dentro do factory) pra manter
// identidade estável entre renders da tabela — só assim os hooks (contexto
// de colaboração) funcionam corretamente célula a célula.
const ProjectRowPresenceBadge: React.FC<{ projectId: string }> = ({ projectId }) => {
  const { entriesByObject } = useResourcesCollaboration();
  const entries = entriesByObject.get(projectId) ?? [];
  if (entries.length === 0) return null;
  return <ObjectPresenceBadge entries={entries} className={styles.presenceStack} />;
};

interface EventProjectColumnsHandlers extends ProjectItemActionHandlers {
  selectedIds?: Set<string>;
  onToggleSelect?: (id: string) => void;
  onTogglePageSelection?: () => void;
  isPageFullySelected?: boolean;
  // Modo "publicar vários": devolve o motivo quando o projeto NÃO pode ser selecionado (checkbox
  // desabilitado + dica); undefined = selecionável. Sem essa função, toda linha é selecionável.
  getSelectionDisabledReason?: (project: EditProjectItem) => string | undefined;
  // Nada selecionável na página — desabilita o "selecionar todos" do cabeçalho.
  isPageSelectionDisabled?: boolean;
  selectionColor?: string;
  // gate de editar/duplicar/publicar/excluir na linha (ver getProjectItemActions)
  canManageResources?: boolean;
  // Evento em andamento trava o "Despublicar" da linha (ver getProjectItemActions).
  eventStatus?: string | null;
}

export const getEventProjectColumns = (
  handlers?: EventProjectColumnsHandlers,
): GridColDef<EditProjectItem>[] => {
  const selectedIds = handlers?.selectedIds ?? new Set<string>();
  const isPageFullySelected = handlers?.isPageFullySelected ?? false;
  const selectionColor = handlers?.selectionColor ?? "#e81a1a";

  const selectionColumn: GridColDef<EditProjectItem> = {
    field: "selection",
    headerName: "",
    minWidth: 52,
    maxWidth: 52,
    sortable: false,
    filterable: false,
    disableExport: true,
    disableColumnMenu: true,
    align: "center",
    headerAlign: "center",
    renderHeader: () => (
      <div className={styles.selectionHeader}>
        <DefaultCheckbox
          checked={isPageFullySelected}
          disabled={handlers?.isPageSelectionDisabled}
          onChange={() => handlers?.onTogglePageSelection?.()}
          size={18}
          ariaLabel="Selecionar todos da página"
          color={selectionColor}
        />
      </div>
    ),
    renderCell: (params: GridRenderCellParams<EditProjectItem>) => {
      const disabledReason = handlers?.getSelectionDisabledReason?.(params.row);
      return (
        <div className={styles.selectionCell} title={disabledReason}>
          <DefaultCheckbox
            checked={selectedIds.has(params.row.id)}
            disabled={!!disabledReason}
            onChange={() => handlers?.onToggleSelect?.(params.row.id)}
            size={18}
            ariaLabel={
              disabledReason
                ? `${params.row.name} não pode ser selecionado: ${disabledReason}`
                : `Selecionar ${params.row.name}`
            }
            color={selectionColor}
          />
        </div>
      );
    },
  };

  const actionsColumn: GridColDef<EditProjectItem> = {
    field: "actions",
    headerName: "",
    width: 60,
    sortable: false,
    filterable: false,
    disableExport: true,
    disableColumnMenu: true,
    renderCell: (params) => (
      <MuiTableCellContent>
        <ActionDropdown
          iconOnly
          buttonVariant="ghost"
          buttonScheme="neutral"
          buttonSize="md"
          showChevron={false}
          actions={getProjectItemActions(
            params.row,
            !!handlers?.canManageResources,
            handlers?.eventStatus,
          )}
          onSelect={(value) =>
            handleProjectItemAction(value, params.row, handlers)
          }
          ariaLabel={`Ações de ${params.row.name}`}
        />
      </MuiTableCellContent>
    ),
  };

  return [
    selectionColumn,
    {
      field: "name",
      headerName: "Projeto",
      flex: 1.6,
      minWidth: 220,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <MuiTableCellContent>
          {params.row.avatarUrl ? (
            <img
              src={params.row.avatarUrl}
              alt=""
              className={styles.resourceImage}
            />
          ) : (
            <div className={styles.resourceFallback}>
              <FaRegFolderOpen size={18} />
            </div>
          )}
          <div className={styles.resourceInfo}>
            <div className={styles.resourceNameRow}>
              <span className={styles.resourceName}>{params.row.name}</span>
              {!!params.row.attentionMessages?.length && (
                <HoverManyInfoIconWrap
                  icon={LuTriangleAlert}
                  scheme="warning"
                  size="sm"
                  title="Em atenção"
                  messages={params.row.attentionMessages}
                  ariaLabel={`${params.row.name} está em atenção`}
                />
              )}
              <ProjectRowPresenceBadge projectId={params.row.id} />
            </div>
            {params.row.description && (
              <span className={styles.resourceDesc}>
                {params.row.description}
              </span>
            )}
          </div>
        </MuiTableCellContent>
      ),
    },
    {
      field: "status",
      headerName: "Status",
      width: 160,
      sortable: false,
      filterable: false,
      renderCell: (params) => {
        const badge = getProjectStatusBadge(params.row);
        return (
          <MuiTableCellContent>
            <EventResourceStatusBadge
              label={badge.label}
              variant={badge.variant}
              icon={badge.icon}
            />
          </MuiTableCellContent>
        );
      },
    },
    {
      field: "groupMembers",
      headerName: "Equipe",
      width: 130,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <MuiTableCellContent>
          <AvatarGroup
            members={params.row.groupMembers.map((m) => ({
              id: m.id,
              name: m.name,
              avatar: m.avatar ?? undefined,
            }))}
            maxVisible={3}
            size={24}
            hasLabel={false}
          />
        </MuiTableCellContent>
      ),
    },
    {
      field: "submissionDate",
      headerName: "Data",
      width: 130,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <MuiTableCellContent>
          {params.row.submissionDate ? (
            <span className={styles.dateCell}>
              <LuCalendar size={13} />{" "}
              {formatDateCompactLabel(params.row.submissionDate)}
            </span>
          ) : (
            <span className={styles.dateCellEmpty}>—</span>
          )}
        </MuiTableCellContent>
      ),
    },
    actionsColumn,
  ];
};
