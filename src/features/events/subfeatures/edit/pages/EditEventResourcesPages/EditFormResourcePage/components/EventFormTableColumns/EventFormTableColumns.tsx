import React from "react";
import { Link } from "react-router-dom";
import { GridColDef, GridRenderCellParams } from "@mui/x-data-grid";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import MuiTableCellContent from "@/shared/mui/components/table/MuiTableCellContent/MuiTableCellContent";
import { LuCalendar, LuFileText, LuFolder, LuTriangleAlert, LuStar } from "react-icons/lu";
import HoverManyInfoIconWrap from "@/shared/components/primitives/icon/HoverManyInfoIconWrap";
import HoverOverflowListWrap from "@/shared/components/overlay/popover/HoverOverflowListWrap";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import { EditFormItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import ObjectPresenceBadge from "@/shared/components/collaboration/ObjectPresenceBadge";
import { useResourcesCollaboration } from "@/features/events/subfeatures/edit/contexts/ResourcesCollaborationContext";
import { formatDateCompactLabel } from "@/shared/utils/date/formatDate";
import { buildProjectDetailPath } from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import {
  getFormItemActions,
  handleFormItemAction,
  FormItemActionHandlers,
} from "../../constants/formItem.actions";
import {
  getFormStatusBadge,
  getFormTypeLabel,
} from "../../constants/formBadge.config";
import styles from "./EventFormTableColumns.module.scss";

// Componente próprio (não função anônima dentro do factory) pra manter
// identidade estável entre renders da tabela — ver comentário equivalente em
// EventProjectTableColumns.
const FormRowPresenceBadge: React.FC<{ formId: string }> = ({ formId }) => {
  const { entriesByObject } = useResourcesCollaboration();
  const entries = entriesByObject.get(formId) ?? [];
  if (entries.length === 0) return null;
  return <ObjectPresenceBadge entries={entries} className={styles.presenceStack} />;
};

interface EventFormColumnsHandlers extends FormItemActionHandlers {
  selectedIds?: Set<string>;
  onToggleSelect?: (id: string) => void;
  onTogglePageSelection?: () => void;
  isPageFullySelected?: boolean;
  // Modo "publicar vários": devolve o motivo quando o formulário NÃO pode ser selecionado (checkbox
  // desabilitado + dica); undefined = selecionável. Sem essa função, toda linha é selecionável.
  getSelectionDisabledReason?: (form: EditFormItem) => string | undefined;
  // Nada selecionável na página — desabilita o "selecionar todos" do cabeçalho.
  isPageSelectionDisabled?: boolean;
  selectionColor?: string;
  // gate de editar/duplicar/arquivar/excluir na linha (ver getFormItemActions)
  canManageResources?: boolean;
  // usado pra montar o link de cada projeto vinculado na coluna "Projeto"
  eventId?: string | null;
}

export const getEventFormColumns = (
  handlers?: EventFormColumnsHandlers,
): GridColDef<EditFormItem>[] => {
  const selectedIds = handlers?.selectedIds ?? new Set<string>();
  const isPageFullySelected = handlers?.isPageFullySelected ?? false;

  const selectionColumn: GridColDef<EditFormItem> = {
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
          color={handlers?.selectionColor ?? "#e81a1a"}
        />
      </div>
    ),
    renderCell: (params: GridRenderCellParams<EditFormItem>) => {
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
                ? `${params.row.title} não pode ser selecionado: ${disabledReason}`
                : `Selecionar ${params.row.title}`
            }
            color={handlers?.selectionColor}
          />
        </div>
      );
    },
  };

  const actionsColumn: GridColDef<EditFormItem> = {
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
          actions={getFormItemActions(
            !!handlers?.canManageResources,
            params.row.status,
            params.row.sectionsCount,
            params.row,
          )}
          onSelect={(value) =>
            handleFormItemAction(value, params.row, handlers)
          }
          ariaLabel={`Ações de ${params.row.title}`}
        />
      </MuiTableCellContent>
    ),
  };

  return [
    selectionColumn,
    {
      field: "title",
      headerName: "Formulário",
      flex: 1.6,
      minWidth: 220,
      sortable: false,
      renderCell: (params) => (
        <MuiTableCellContent>
          {params.row.formSnapshotUrl ? (
            <img
              src={params.row.formSnapshotUrl}
              alt=""
              className={styles.resourceImage}
            />
          ) : (
            <div className={styles.resourceFallback}>
              <LuFileText size={18} />
            </div>
          )}
          <div className={styles.resourceInfo}>
            <div className={styles.resourceNameRow}>
              <span className={styles.resourceName}>{params.row.title}</span>
              {!!params.row.attentionMessages?.length && (
                <HoverManyInfoIconWrap
                  icon={LuTriangleAlert}
                  scheme="warning"
                  size="sm"
                  title="Em atenção"
                  messages={params.row.attentionMessages}
                  ariaLabel={`${params.row.title} está em atenção`}
                />
              )}
              <FormRowPresenceBadge formId={params.row.id} />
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
      width: 250,
      sortable: false,
      renderCell: (params) => {
        const badge = getFormStatusBadge(params.row.status);
        const hasScoring =
          params.row.settings?.evaluation?.scoringMode === "enabled";
        return (
          <MuiTableCellContent gap="sm">
            <EventResourceStatusBadge
              label={badge.label}
              variant={badge.variant}
              icon={badge.icon}
            />
            {hasScoring && (
              <EventResourceStatusBadge
                label="Com pontuação"
                icon={LuStar}
                customColor="#d58700"
              />
            )}
          </MuiTableCellContent>
        );
      },
    },
    {
      field: "type",
      headerName: "Tipo",
      width: 120,
      sortable: false,
      renderCell: (params) => (
        <MuiTableCellContent>
          <span className={styles.typeBadge}>
            {getFormTypeLabel(params.row.type)}
          </span>
        </MuiTableCellContent>
      ),
    },
    {
      field: "projects",
      headerName: "Projetos",
      width: 200,
      sortable: false,
      renderCell: (params) => {
        const projects = params.row.projects ?? [];
        if (projects.length === 0) {
          return (
            <MuiTableCellContent>
              <span className={styles.projectText}>—</span>
            </MuiTableCellContent>
          );
        }
        const eventId = handlers?.eventId ?? "";
        const projectAvatarMembers = projects.map((project) => ({
          id: project.id,
          name: project.name,
          avatar: project.avatarUrl ?? undefined,
        }));
        return (
          <MuiTableCellContent>
            <HoverOverflowListWrap
              items={projects}
              getKey={(project) => project.id}
              renderItem={(project) => (
                <Link
                  to={buildProjectDetailPath(eventId, project.id)}
                  className={styles.popoverProjectRow}
                >
                  {project.avatarUrl ? (
                    <img
                      src={project.avatarUrl}
                      alt=""
                      className={styles.responsibleAvatar}
                    />
                  ) : (
                    <div className={styles.responsibleAvatarFallback}>
                      <LuFolder size={12} />
                    </div>
                  )}
                  {project.name}
                </Link>
              )}
              title="Projetos vinculados"
              ariaLabel={`Projetos vinculados a ${params.row.title}`}
            >
              <AvatarGroup
                members={projectAvatarMembers}
                scheme="light"
                maxVisible={3}
                size={26}
                hasLabel={false}
                fallbackIcon={LuFolder}
              />
            </HoverOverflowListWrap>
          </MuiTableCellContent>
        );
      },
    },
    {
      field: "fieldCount",
      headerName: "Campos",
      width: 110,
      sortable: false,
      renderCell: (params) => (
        <MuiTableCellContent>
          <span className={styles.fieldCountText}>{params.row.fieldCount}</span>
        </MuiTableCellContent>
      ),
    },
    {
      field: "updatedAt",
      headerName: "Última atualização",
      width: 170,
      sortable: false,
      renderCell: (params) => (
        <MuiTableCellContent>
          {params.row.updatedAt ? (
            <span className={styles.dateCell}>
              <LuCalendar size={13} />{" "}
              {formatDateCompactLabel(params.row.updatedAt)}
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
