import React from "react";
import styles from "./ActivityFeedToolbar.module.scss";
import BaseToolbar from "@/shared/components/toolbar/BaseToolbar";
import ToolbarRow from "@/shared/components/toolbar/ToolbarRow";
import SelectDropdown from "@/shared/components/dropdown/SelectDropdown";
import ActionDropdown from "@/shared/components/dropdown/ActionDropdown";
import { ActivityEntityType } from "@/shared/types/features/activity/activity.types";
import { activityEntityFilterDropdownOptions } from "@/shared/constants/options/dropdown/activity/activityEntityFilterDropdown.optons";
import { ActivityFeedToolbarProps } from "./types";
import SecondaryButton from "@/shared/components/toggle/button/SecondaryButton";

const ActivityFeedToolbar: React.FC<ActivityFeedToolbarProps> = ({
  entityFilter = "all",
  onEntityFilterChange,
  onExport,
  onMarkAllRead,
}) => {
  return (
    <BaseToolbar className={styles.toolbar}>
      <ToolbarRow spacingContent>
        <div className={styles.containerRow}>
          <SelectDropdown<ActivityEntityType | "all">
            options={activityEntityFilterDropdownOptions}
            selected={entityFilter}
            onChange={(v) => onEntityFilterChange(v as ActivityEntityType | "all")}
            placeholder="Tipo"
            iconName="FaFilter"
            toggleDropdownStyle={{ height: "100%" }}
          />
          <ActionDropdown
            label="Ações"
            icon="FaEllipsisH"
            actions={[
              { label: "Marcar tudo como lido", value: "mark_all", iconName: "FaCheck" },
              { label: "Exportar CSV", value: "export_csv", iconName: "FaFileCsv" },
            ]}
            onSelect={(v) => {
              if (v === "mark_all" && onMarkAllRead) onMarkAllRead();
              if (v === "export_csv" && onExport) onExport();
            }}
          />
        </div>
        <div className={styles.containerRow}>
          <SecondaryButton text="Exportar" iconLeftName="FaFileExport" variant="outlined" onClick={onExport} />
          <SecondaryButton text="Marcar tudo lido" iconLeftName="FaCheck" variant="simple" onClick={onMarkAllRead} />
        </div>
      </ToolbarRow>
    </BaseToolbar>
  );
};

export default ActivityFeedToolbar;
