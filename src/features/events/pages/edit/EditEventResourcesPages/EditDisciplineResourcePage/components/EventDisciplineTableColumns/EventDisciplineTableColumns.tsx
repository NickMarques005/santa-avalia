import React from "react";
import { GridColDef, GridRenderCellParams } from "@mui/x-data-grid";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import MuiTableCellContent from "@/shared/mui/components/table/MuiTableCellContent/MuiTableCellContent";
import { LuCalendar, LuBookOpen } from "react-icons/lu";
import { FaRegUser } from "react-icons/fa";
import { EditDisciplineItem } from "@/features/events/types/edit/discipline/discipline.types";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import HoverOverflowListWrap from "@/shared/components/overlay/popover/HoverOverflowListWrap";
import ObjectPresenceBadge from "@/shared/components/collaboration/ObjectPresenceBadge";
import { useResourcesCollaboration } from "@/features/events/contexts/edit/ResourcesCollaborationContext";
import { formatDateCompactLabel } from "@/shared/utils/date/formatDate";
import {
  getDisciplineItemActions,
  handleDisciplineItemAction,
  DisciplineItemActionHandlers,
} from "../../constants/disciplineItem.actions";
import { getDisciplineTypeLabel } from "../../constants/disciplineBadge.config";
import styles from "./EventDisciplineTableColumns.module.scss";

// Componente próprio (não função anônima dentro do factory) pra manter
// identidade estável entre renders da tabela — ver comentário equivalente em
// EventProjectTableColumns.
const DisciplineRowPresenceBadge: React.FC<{ disciplineId: string }> = ({
  disciplineId,
}) => {
  const { entriesByObject } = useResourcesCollaboration();
  const entries = entriesByObject.get(disciplineId) ?? [];
  if (entries.length === 0) return null;
  return <ObjectPresenceBadge entries={entries} className={styles.presenceStack} />;
};

interface EventDisciplineColumnsHandlers extends DisciplineItemActionHandlers {
  selectedIds?: Set<string>;
  onToggleSelect?: (id: string) => void;
  onTogglePageSelection?: () => void;
  isPageFullySelected?: boolean;
  // gate de editar/duplicar/excluir na linha (ver getDisciplineItemActions)
  canManageResources?: boolean;
}

export const getEventDisciplineColumns = (
  handlers?: EventDisciplineColumnsHandlers,
): GridColDef<EditDisciplineItem>[] => {
  const selectedIds = handlers?.selectedIds ?? new Set<string>();
  const isPageFullySelected = handlers?.isPageFullySelected ?? false;

  const selectionColumn: GridColDef<EditDisciplineItem> = {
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
          onChange={() => handlers?.onTogglePageSelection?.()}
          size={18}
          ariaLabel="Selecionar todos da página"
          color={"#e81a1a"}
        />
      </div>
    ),
    renderCell: (params: GridRenderCellParams<EditDisciplineItem>) => (
      <div className={styles.selectionCell}>
        <DefaultCheckbox
          checked={selectedIds.has(params.row.id)}
          onChange={() => handlers?.onToggleSelect?.(params.row.id)}
          size={18}
          ariaLabel={`Selecionar ${params.row.name}`}
          color={"#e81a1a"}
        />
      </div>
    ),
  };

  const actionsColumn: GridColDef<EditDisciplineItem> = {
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
          actions={getDisciplineItemActions(
            params.row,
            !!handlers?.canManageResources,
          )}
          onSelect={(value) =>
            handleDisciplineItemAction(value, params.row, handlers)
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
      headerName: "Disciplina",
      flex: 1.6,
      minWidth: 220,
      sortable: false,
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
              <LuBookOpen size={18} />
            </div>
          )}
          <div className={styles.resourceInfo}>
            <div className={styles.resourceNameRow}>
              <span className={styles.resourceName}>{params.row.name}</span>
              <DisciplineRowPresenceBadge disciplineId={params.row.id} />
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
      field: "type",
      headerName: "Tipo",
      width: 140,
      sortable: false,
      renderCell: (params) => (
        <MuiTableCellContent>
          <span
            className={styles.typeBadge}
            data-variant={params.row.isTemplate ? "template" : "custom"}
          >
            {getDisciplineTypeLabel(params.row.isTemplate)}
          </span>
        </MuiTableCellContent>
      ),
    },
    {
      field: "academicResponsibles",
      headerName: "Responsável Acadêmico",
      width: 200,
      sortable: false,
      renderCell: (params) => {
        const responsibles = params.row.academicResponsibles ?? [];
        if (responsibles.length === 0) {
          return (
            <MuiTableCellContent>
              <span className={styles.responsibleEmpty}>Não informado</span>
            </MuiTableCellContent>
          );
        }
        const [first, ...rest] = responsibles;
        return (
          <MuiTableCellContent>
            {first.avatarUrl ? (
              <img src={first.avatarUrl} alt="" className={styles.responsibleAvatar} />
            ) : (
              <div className={styles.responsibleAvatarFallback}>
                <FaRegUser size={12} />
              </div>
            )}
            <span className={styles.responsibleName}>{first.name}</span>
            {rest.length > 0 && (
              <HoverOverflowListWrap
                items={rest}
                getKey={(r) => r.id ?? r.name}
                renderItem={(r) => (
                  <span className={styles.popoverResponsibleRow}>
                    {r.avatarUrl ? (
                      <img src={r.avatarUrl} alt="" className={styles.responsibleAvatar} />
                    ) : (
                      <div className={styles.responsibleAvatarFallback}>
                        <FaRegUser size={12} />
                      </div>
                    )}
                    {r.name}
                  </span>
                )}
                title="Responsáveis acadêmicos"
                className={styles.responsibleMoreBadge}
                ariaLabel={`Mais ${rest.length} responsáveis acadêmicos de ${params.row.name}`}
              >
                +{rest.length}
              </HoverOverflowListWrap>
            )}
          </MuiTableCellContent>
        );
      },
    },
    {
      field: "projectsCount",
      headerName: "Projetos vinculados",
      width: 170,
      sortable: false,
      renderCell: (params) =>
        params.row.projectsCount === 0 ? (
          <MuiTableCellContent>
            <EventResourceStatusBadge label="Sem vínculo" variant="warning" />
          </MuiTableCellContent>
        ) : (
          <MuiTableCellContent>
            <span className={styles.projectsCountText}>
              {params.row.projectsCount} projeto
              {params.row.projectsCount === 1 ? "" : "s"}
            </span>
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
