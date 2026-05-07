import Button from "@/shared/components/controls/toggle/button/Button";
import React from "react";
import styles from "./ActivityFeedToolbar.module.scss";
import BaseToolbar from "@/shared/components/composition/toolbar/BaseToolbar";
import ToolbarRow from "@/shared/components/composition/toolbar/ToolbarRow";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { ActivityEntityType } from "@/shared/types/features/activity/activity.types";
import { activityEntityFilterDropdownOptions } from "@/shared/constants/options/dropdown/activity/activityEntityFilterDropdown.optons";
import { ActivityFeedToolbarProps } from "./types";
import { LuCheck, LuFilter } from "react-icons/lu";
import { PiFileCsvBold } from "react-icons/pi";
import { TbCheck, TbFileExport } from "react-icons/tb";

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
            onChange={(v) =>
              onEntityFilterChange(v as ActivityEntityType | "all")
            }
            placeholder="Tipo"
            icon={LuFilter}
            toggleDropdownStyle={{
              height: "100%",
            }}
          />
          <ActionDropdown
            label={"Mais ações"}
            actions={[
              {
                label: "Marcar tudo como lido",
                value: "mark_all",
                icon: LuCheck,
              },
              {
                label: "Exportar CSV",
                value: "export_csv",
                icon: PiFileCsvBold,
              },
            ]}
            onSelect={(v) => {
              if (v === "mark_all" && onMarkAllRead) onMarkAllRead();
              if (v === "export_csv" && onExport) onExport();
            }}
          />
        </div>
        <div className={styles.containerRow}>
          <Button
            scheme="neutral"
            variant="outline"
            leftIcon={TbFileExport}
            onClick={onExport}
          >
            Exportar
          </Button>
          <Button
            scheme="neutral"
            variant="outline"
            leftIcon={TbCheck}
            onClick={onMarkAllRead}
          >
            Marcar tudo lido
          </Button>
        </div>
      </ToolbarRow>
    </BaseToolbar>
  );
};
export default ActivityFeedToolbar;
