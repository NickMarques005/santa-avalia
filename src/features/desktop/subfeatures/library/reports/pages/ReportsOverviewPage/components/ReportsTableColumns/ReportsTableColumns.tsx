import { GridColDef } from "@mui/x-data-grid";
import { getReportOriginInfo } from "@/features/reports/constants/reportContext.constants";
import { LuClock, LuFolderOpen } from "react-icons/lu";
import MuiTableCellContent from "@/shared/mui/components/table/MuiTableCellContent/MuiTableCellContent";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import type { ResourceBadgeVariant } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import { REPORT_FORMAT_CONFIG } from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditReportResourcePage/constants/reportFormat.config";
import { REPORT_ORIGIN_BADGE } from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditReportResourcePage/constants/reportOrigin.config";
import { getReportOrigin } from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/EditReportResourcePage/helpers/getReportOrigin.helper";
import { REPORT_STATUS_CONFIG } from "@/features/admin/constants/report-status.map.labels";
import { TYPE_CONFIG } from "@/features/reports/constants/reportTypeConfig";
import { getReportSubject } from "@/features/reports/helpers/getReportSubject";
import { formatReportFileSize } from "@/features/reports/helpers/formatReportFileSize";
import type { ReportItem, ReportStatus } from "@/shared/types/report/report.types";
import { formatCompactRelativeTime } from "@/shared/utils/date/formatDate";
import styles from "./ReportsTableColumns.module.scss";

const STATUS_VARIANT: Record<ReportStatus, ResourceBadgeVariant> = {
  requested: "neutral",
  generating: "warning",
  ready: "info",
  persisted: "success",
  expired: "neutral",
  failed: "danger",
};

export interface ReportsColumnsHandlers {
  getMenuOptions?: (report: ReportItem) => ActionDropdownOption[];
  // Mobile: só relatório, status e ações.
  compact?: boolean;
}

const COMPACT_FIELDS = new Set(["title", "status", "actions"]);

export const getReportsTableColumns = ({
  getMenuOptions,
  compact = false,
}: ReportsColumnsHandlers): GridColDef<ReportItem>[] =>
  allColumns(getMenuOptions).filter((column) => !compact || COMPACT_FIELDS.has(column.field));

const allColumns = (getMenuOptions: ReportsColumnsHandlers["getMenuOptions"]): GridColDef<ReportItem>[] => [
  {
    field: "title",
    headerName: "Relatório",
    flex: 1.8,
    minWidth: 260,
    sortable: false,
    renderCell: ({ row }) => {
      const typeConfig = TYPE_CONFIG[row.type];
      const TypeIcon = typeConfig.icon;
      const subtitle = [getReportOriginInfo(row).name, getReportSubject(row)?.label].filter(Boolean).join(" · ");
      return (
        <MuiTableCellContent>
          <span
            className={styles.typeLead}
            style={{ "--accent": typeConfig.accent, "--accent-bg": typeConfig.trackColor } as React.CSSProperties}
          >
            <TypeIcon size={18} />
          </span>
          <div className={styles.titleInfo}>
            <span className={styles.title} title={row.title}>
              {row.title}
            </span>
            {subtitle && (
              <span className={styles.subtitle} title={subtitle}>
                <LuFolderOpen size={12} /> {subtitle}
              </span>
            )}
          </div>
        </MuiTableCellContent>
      );
    },
  },
  {
    field: "type",
    headerName: "Tipo",
    width: 130,
    sortable: false,
    renderCell: ({ row }) => (
      <MuiTableCellContent>
        <span className={styles.text}>{TYPE_CONFIG[row.type].label}</span>
      </MuiTableCellContent>
    ),
  },
  {
    field: "format",
    headerName: "Formato",
    width: 110,
    sortable: false,
    renderCell: ({ row }) => {
      const { icon: FormatIcon, label } = REPORT_FORMAT_CONFIG[row.format];
      return (
        <MuiTableCellContent gap="sm">
          <FormatIcon size={15} className={styles.muted} />
          <span className={styles.text}>{label}</span>
        </MuiTableCellContent>
      );
    },
  },
  {
    field: "status",
    headerName: "Status",
    width: 130,
    sortable: false,
    renderCell: ({ row }) => (
      <MuiTableCellContent>
        <EventResourceStatusBadge
          label={REPORT_STATUS_CONFIG[row.status].label}
          variant={STATUS_VARIANT[row.status]}
          icon={REPORT_STATUS_CONFIG[row.status].iconCompact}
        />
      </MuiTableCellContent>
    ),
  },
  {
    field: "origin",
    headerName: "Origem",
    width: 140,
    sortable: false,
    renderCell: ({ row }) => {
      const origin = REPORT_ORIGIN_BADGE[getReportOrigin(row)];
      return (
        <MuiTableCellContent>
          <EventResourceStatusBadge label={origin.label} variant={origin.variant} icon={origin.icon} />
        </MuiTableCellContent>
      );
    },
  },
  {
    field: "fileSizeKb",
    headerName: "Tamanho",
    width: 100,
    sortable: false,
    renderCell: ({ row }) => (
      <MuiTableCellContent>
        <span className={styles.text}>{formatReportFileSize(row.fileSizeKb)}</span>
      </MuiTableCellContent>
    ),
  },
  {
    field: "createdAt",
    headerName: "Criado",
    width: 130,
    sortable: false,
    renderCell: ({ row }) => (
      <MuiTableCellContent gap="sm">
        {row.createdAt ? (
          <>
            <LuClock size={13} className={styles.muted} />
            <span className={styles.text}>{formatCompactRelativeTime(row.createdAt)}</span>
          </>
        ) : (
          <span className={styles.muted}>—</span>
        )}
      </MuiTableCellContent>
    ),
  },
  {
    field: "actions",
    headerName: "",
    width: 60,
    sortable: false,
    filterable: false,
    disableExport: true,
    disableColumnMenu: true,
    renderCell: ({ row }) => {
      const options = getMenuOptions?.(row) ?? [];
      return (
        <MuiTableCellContent>
          {options.length > 0 && (
            // o clique no menu não pode abrir o relatório (onRowClick)
            <div onClick={(event) => event.stopPropagation()}>
              <ActionDropdown
                iconOnly
                buttonVariant="ghost"
                buttonScheme="neutral"
                buttonSize="sm"
                radius="circle"
                showChevron={false}
                actions={options}
                ariaLabel="Menu de opções"
              />
            </div>
          )}
        </MuiTableCellContent>
      );
    },
  },
];
