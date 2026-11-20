import { getReportOriginInfo } from "@/features/reports/constants/reportContext.constants";
import {
  GridColDef,
  GridRenderCellParams,
  GridColumnVisibilityModel,
} from "@mui/x-data-grid";
import clsx from "clsx";
import { LuLink } from "react-icons/lu";
import DefaultCheckbox from "@/shared/components/controls/input/DefaultCheckbox";
import ProfileAvatar from "@/shared/components/primitives/avatar/ProfileAvatar";
import { getAvatarColor, getAvatarTextColor } from "@/features/admin/constants/user-status.map.labels";
import { ReportOriginBadge, ReportStatusBadge, ReportTypeBadge } from "@/features/admin/components/_badges/ReportBadges";
import AdminReportCardDropdown from "@/features/admin/components/_cards/shared/AdminReportCardDropdown";
import type { AdminReportCardActionHandler } from "@/features/admin/components/_cards/adminReportCard.types";
import type { AdminReportItem } from "@/features/admin/types/adminReport.types";
import { REPORT_FORMAT_IMAGES, REPORT_FORMAT_LABELS } from "@/features/reports/constants/reportFormatImages";
import { getReportOrigin } from "@/features/reports/helpers/getReportOrigin";
import { getReportSubject } from "@/features/reports/helpers/getReportSubject";
import { formatReportFileSize } from "@/features/reports/helpers/formatReportFileSize";
import { formatDateCompactLabel } from "@/shared/utils/date/formatDate";
import styles from "./ManageReportsTableColumns.module.scss";

const ADMIN_CHECKBOX_COLOR = "#2563eb";

interface ColumnsHandlers {
  onAction: AdminReportCardActionHandler;
  isTabletDown?: boolean;
  // Seleção
  selectionMode?: boolean;
  selectedIds?: Set<string>;
  onToggleSelect?: (id: string) => void;
  // Select-all (página atual)
  onTogglePageSelection?: () => void;
  isPageFullySelected?: boolean;
  // Linhas com operação em andamento
  pendingIds?: Set<string>;
}

export const getManageReportsColumnVisibility = ({
  isLaptopDown,
  isTabletDown,
  isMobileLargeDown,
}: {
  isLaptopDown: boolean;
  isTabletDown: boolean;
  isMobileLargeDown: boolean;
}): GridColumnVisibilityModel => ({
  format: !isLaptopDown,
  links: !isLaptopDown,
  size: !isTabletDown,
  createdAt: !isTabletDown,
  origin: !isTabletDown,
  creator: !isTabletDown,
  event: !isMobileLargeDown,
  type: !isMobileLargeDown,
});

export const getManageReportsColumns = (
  handlers: ColumnsHandlers,
): GridColDef<AdminReportItem>[] => {
  const {
    onAction,
    selectionMode = false, // true = exibe a coluna de checkboxes
    selectedIds = new Set<string>(),
    pendingIds = new Set<string>(),
    isPageFullySelected = false,
  } = handlers;

  // Coluna de seleção (checkboxes azuis, tema admin) — incluída só quando pedida (MUI não colapsa width 0 direito).
  const selectionColumn: GridColDef<AdminReportItem> = {
    field: "selection",
    headerName: "",
    minWidth: 44,
    maxWidth: 58,
    flex: 1,
    sortable: false,
    filterable: false,
    disableExport: true,
    disableColumnMenu: true,
    headerAlign: "center",
    renderHeader: () => (
      <div className={styles.centerCell}>
        <DefaultCheckbox
          checked={isPageFullySelected}
          onChange={() => handlers.onTogglePageSelection?.()}
          color={ADMIN_CHECKBOX_COLOR}
          size={18}
          ariaLabel="Selecionar todos da página"
        />
      </div>
    ),
    renderCell: (params: GridRenderCellParams<AdminReportItem>) => (
      <div className={styles.centerCell}>
        <DefaultCheckbox
          checked={selectedIds.has(params.row.id)}
          onChange={() => handlers.onToggleSelect?.(params.row.id)}
          color={ADMIN_CHECKBOX_COLOR}
          size={18}
          ariaLabel={`Selecionar relatório ${params.row.title}`}
        />
      </div>
    ),
  };

  const cell = (id: string, content: React.ReactNode) => (
    <div className={clsx(styles.cell, pendingIds.has(id) && styles.pending)}>{content}</div>
  );

  return [
    ...(selectionMode ? [selectionColumn] : []),
    {
      field: "title",
      headerName: "Relatório",
      flex: 2.2,
      minWidth: 230,
      renderCell: ({ row }: GridRenderCellParams<AdminReportItem>) => {
        const subject = getReportSubject(row);
        return cell(
          row.id,
          <>
            <img className={styles.formatIcon} src={REPORT_FORMAT_IMAGES[row.format]} alt={REPORT_FORMAT_LABELS[row.format]} />
            <div className={styles.titleWrap}>
              <span className={styles.title} title={row.title}>{row.title}</span>
              {subject && <span className={styles.subtitle} title={subject.label}>{subject.label}</span>}
            </div>
          </>,
        );
      },
    },
    {
      field: "event",
      headerName: "Evento / apresentação",
      flex: 1.4,
      minWidth: 150,
      sortable: false,
      renderCell: ({ row }: GridRenderCellParams<AdminReportItem>) =>
        cell(row.id, <span className={styles.text} title={getReportOriginInfo(row).name ?? undefined}>{getReportOriginInfo(row).name ?? "—"}</span>),
    },
    {
      field: "type",
      headerName: "Tipo",
      width: 135,
      sortable: false,
      renderCell: ({ row }: GridRenderCellParams<AdminReportItem>) => cell(row.id, <ReportTypeBadge type={row.type} />),
    },
    {
      field: "format",
      headerName: "Formato",
      width: 90,
      sortable: false,
      renderCell: ({ row }: GridRenderCellParams<AdminReportItem>) =>
        cell(row.id, <span className={styles.text}>{REPORT_FORMAT_LABELS[row.format]}</span>),
    },
    {
      field: "status",
      headerName: "Status",
      width: 125,
      sortable: false,
      renderCell: ({ row }: GridRenderCellParams<AdminReportItem>) =>
        cell(row.id, <ReportStatusBadge status={row.status} />),
    },
    {
      field: "origin",
      headerName: "Origem",
      width: 135,
      sortable: false,
      renderCell: ({ row }: GridRenderCellParams<AdminReportItem>) =>
        cell(row.id, <ReportOriginBadge origin={getReportOrigin(row)} />),
    },
    {
      field: "creator",
      headerName: "Criado por",
      flex: 1.2,
      minWidth: 150,
      sortable: false,
      renderCell: ({ row }: GridRenderCellParams<AdminReportItem>) => {
        const name = row.createdByName ?? "Usuário removido";
        return cell(
          row.id,
          <>
            <ProfileAvatar
              size={26}
              avatarImage={row.createdByAvatar ?? undefined}
              backgroundColor={getAvatarColor(name)}
              iconColor={getAvatarTextColor(name)}
            />
            <span className={styles.text} title={name}>{name}</span>
          </>,
        );
      },
    },
    {
      field: "size",
      headerName: "Tamanho",
      width: 95,
      sortable: false,
      renderCell: ({ row }: GridRenderCellParams<AdminReportItem>) =>
        cell(row.id, <span className={styles.text}>{formatReportFileSize(row.fileSizeKb)}</span>),
    },
    {
      field: "createdAt",
      headerName: "Criado em",
      width: 130,
      sortable: false,
      renderCell: ({ row }: GridRenderCellParams<AdminReportItem>) =>
        cell(row.id, <span className={styles.text}>{formatDateCompactLabel(row.createdAt)}</span>),
    },
    {
      field: "links",
      headerName: "Links",
      width: 80,
      sortable: false,
      renderCell: ({ row }: GridRenderCellParams<AdminReportItem>) =>
        cell(
          row.id,
          <span className={clsx(styles.links, row.activeShareCount === 0 && styles.linksEmpty)}>
            <LuLink size={14} />
            {row.activeShareCount}
          </span>,
        ),
    },
    {
      field: "actions",
      headerName: "",
      width: 64,
      flex: 0,
      sortable: false,
      filterable: false,
      disableExport: true,
      renderCell: ({ row }: GridRenderCellParams<AdminReportItem>) =>
        cell(
          row.id,
          <AdminReportCardDropdown
            report={row}
            mode="manage"
            onAction={onAction}
            buttonVariant="ghost"
            buttonScheme="neutral"
            iconSize={18}
          />,
        ),
    },
  ];
};
