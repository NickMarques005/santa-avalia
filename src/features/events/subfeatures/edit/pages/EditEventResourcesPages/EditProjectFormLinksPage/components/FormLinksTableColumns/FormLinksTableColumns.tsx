import { GridColDef, GridRenderCellParams } from "@mui/x-data-grid";
import { FaRegFolderOpen } from "react-icons/fa6";
import { LuFileText } from "react-icons/lu";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import MuiTableCellContent from "@/shared/mui/components/table/MuiTableCellContent/MuiTableCellContent";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import { getFormStatusBadge } from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditFormResourcePage/constants/formBadge.config";
import type { SessionFormAssignmentItem } from "@/features/events/subfeatures/edit/types/session/session-assignable-item.types";
import {
  getFormLinkItemActions,
  handleFormLinkItemAction,
  FormLinkItemActionHandlers,
} from "../../constants/formLinkItem.actions";
import styles from "./FormLinksTableColumns.module.scss";

interface FormLinksColumnsHandlers extends FormLinkItemActionHandlers {
  selectedIds?: Set<string>;
  onToggleSelect?: (id: string) => void;
  onTogglePageSelection?: () => void;
  isPageFullySelected?: boolean;
  canManageResources?: boolean;
  isProjectPublished?: (projectId: string) => boolean;
}

export const getFormLinksColumns = (
  handlers?: FormLinksColumnsHandlers,
): GridColDef<SessionFormAssignmentItem>[] => {
  const selectedIds = handlers?.selectedIds ?? new Set<string>();
  const isPageFullySelected = handlers?.isPageFullySelected ?? false;

  const selectionColumn: GridColDef<SessionFormAssignmentItem> = {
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
    renderCell: (params: GridRenderCellParams<SessionFormAssignmentItem>) => (
      <div className={styles.selectionCell}>
        <DefaultCheckbox
          checked={selectedIds.has(params.row.assignmentId)}
          onChange={() => handlers?.onToggleSelect?.(params.row.assignmentId)}
          size={18}
          ariaLabel={`Selecionar vínculo ${params.row.projectName} × ${params.row.formTitle}`}
        />
      </div>
    ),
  };

  const actionsColumn: GridColDef<SessionFormAssignmentItem> = {
    field: "actions",
    headerName: "",
    width: 60,
    sortable: false,
    filterable: false,
    disableExport: true,
    disableColumnMenu: true,
    renderCell: (params) => {
      const isPublished = handlers?.isProjectPublished?.(params.row.projectId) ?? false;
      return (
        <MuiTableCellContent>
          <ActionDropdown
            iconOnly
            buttonVariant="ghost"
            buttonScheme="neutral"
            buttonSize="md"
            showChevron={false}
            actions={getFormLinkItemActions(params.row, !!handlers?.canManageResources).map(
              (action) =>
                action.value === "remove" ? { ...action, disabled: isPublished } : action,
            )}
            onSelect={(value) => handleFormLinkItemAction(value, params.row, handlers)}
            ariaLabel={`Ações do vínculo ${params.row.projectName} × ${params.row.formTitle}`}
          />
        </MuiTableCellContent>
      );
    },
  };

  return [
    selectionColumn,
    {
      field: "projectName",
      headerName: "Projeto",
      flex: 1.2,
      minWidth: 200,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <MuiTableCellContent>
          {params.row.projectAvatarUrl ? (
            <img src={params.row.projectAvatarUrl} alt="" className={styles.resourceImage} />
          ) : (
            <div className={styles.resourceFallback}>
              <FaRegFolderOpen size={18} />
            </div>
          )}
          <span className={styles.resourceName}>{params.row.projectName}</span>
        </MuiTableCellContent>
      ),
    },
    {
      field: "formTitle",
      headerName: "Formulário",
      flex: 1.2,
      minWidth: 200,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <MuiTableCellContent>
          {params.row.formSnapshotUrl ? (
            <img src={params.row.formSnapshotUrl} alt="" className={styles.resourceImage} />
          ) : (
            <div className={styles.resourceFallback}>
              <LuFileText size={16} />
            </div>
          )}
          <span className={styles.resourceName}>{params.row.formTitle}</span>
        </MuiTableCellContent>
      ),
    },
    {
      field: "formStatus",
      headerName: "Status",
      width: 140,
      sortable: false,
      filterable: false,
      renderCell: (params) => {
        const badge = getFormStatusBadge(params.row.formStatus ?? "draft");
        return (
          <MuiTableCellContent>
            <EventResourceStatusBadge label={badge.label} variant={badge.variant} icon={badge.icon} />
          </MuiTableCellContent>
        );
      },
    },
    {
      field: "accessMode",
      headerName: "Acesso",
      width: 110,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <MuiTableCellContent>
          <span className={styles.metaText}>
            {params.row.accessMode === "open" ? "Aberto" : "Restrito"}
          </span>
        </MuiTableCellContent>
      ),
    },
    {
      field: "relativeWeight",
      headerName: "Peso",
      width: 90,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <MuiTableCellContent>
          <span className={styles.metaText}>
            {params.row.relativeWeight != null ? params.row.relativeWeight : "—"}
          </span>
        </MuiTableCellContent>
      ),
    },
    {
      field: "gradedEvaluators",
      headerName: "Avaliadores",
      width: 130,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <MuiTableCellContent>
          <AvatarGroup
            members={params.row.gradedEvaluators.map((e) => ({
              id: e.userId,
              name: e.name,
              avatar: e.avatarUrl,
            }))}
            maxVisible={3}
            size={24}
            hasLabel={false}
          />
        </MuiTableCellContent>
      ),
    },
    actionsColumn,
  ];
};

export default getFormLinksColumns;
