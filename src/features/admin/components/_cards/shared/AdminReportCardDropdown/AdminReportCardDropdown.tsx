import React, { useMemo } from "react";
import { LuEllipsisVertical } from "react-icons/lu";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import type {
  AdminReportCardMode,
  AdminReportCardReport,
  AdminReportMenuAction,
} from "../../adminReportCard.types";
import { buildAdminReportMenuOptions } from "../adminReportMenuOptions";

interface AdminReportCardDropdownProps {
  report: AdminReportCardReport;
  mode: AdminReportCardMode;
  onAction?: (action: AdminReportMenuAction, report: AdminReportCardReport) => void;
  // Nos cards é outline/neutral (fundo claro); a tabela usa ghost para não pesar nas linhas.
  buttonVariant?: "ghost" | "outline";
  buttonScheme?: "neutral";
  iconSize?: number;
}

const AdminReportCardDropdown: React.FC<AdminReportCardDropdownProps> = ({
  report,
  mode,
  onAction,
  buttonVariant = "outline",
  buttonScheme = "neutral",
  iconSize = 20,
}) => {
  const options = useMemo(() => buildAdminReportMenuOptions(report, mode), [report, mode]);

  return (
    <span onClick={(e) => e.stopPropagation()}>
      <ActionDropdown
        icon={LuEllipsisVertical}
        iconSize={iconSize}
        ariaLabel="Opções do relatório"
        actions={options}
        onSelect={(value) => onAction?.(value, report)}
        buttonVariant={buttonVariant}
        buttonScheme={buttonScheme}
        radius="circle"
        showChevron={false}
        dropdownMaxWidth={220}
      />
    </span>
  );
};

export default AdminReportCardDropdown;
