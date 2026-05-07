import Button from "@/shared/components/controls/toggle/button/Button";
import { FC } from "react";
import BaseToolbar from "@/shared/components/composition/toolbar/BaseToolbar";
import ToolbarRow from "@/shared/components/composition/toolbar/ToolbarRow";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import styles from "./MyTasksToolbar.module.scss";
import {
  myTaskSortDropdownOptions,
  MyTaskSortType,
} from "@/shared/constants/options/dropdown/task/taskSortDropdown.options";
import {
  myTaskFilterDropdownOptions,
  MyTaskFilterType,
} from "@/shared/constants/options/dropdown/task/taskFilterDropdown.options";
import { manageMyTasksDropdownOptions } from "@/shared/constants/options/dropdown/task/manageMyTasksDropdown.options";
import { MyTasksToolbarProps } from "./types";
import { LuPlus } from "react-icons/lu";

const MyTasksToolbar: FC<MyTasksToolbarProps> = ({
  sort,
  onSortChange,
  filter,
  onFilterChange,
  onCreateTask,
  onBulkAction,
  className,
}) => {
  return (
    <BaseToolbar className={`${styles.baseToolbar} ${className ?? ""}`}>
      <ToolbarRow spacingContent className={styles.row}>
        <div className={styles.left}>
          <div className={styles.control}>
            <SelectDropdown<MyTaskSortType>
              options={myTaskSortDropdownOptions}
              selected={sort}
              onChange={onSortChange}
              placeholder="Ordenar"
              toggleDropdownStyle={{
                height: "40px",
                padding: "6px 10px",
              }}
            />
          </div>

          <div className={styles.control}>
            <SelectDropdown<MyTaskFilterType>
              options={myTaskFilterDropdownOptions}
              selected={filter}
              onChange={onFilterChange}
              placeholder="Filtrar"
              toggleDropdownStyle={{
                height: "40px",
                padding: "6px 10px",
              }}
            />
          </div>

          <div className={styles.control}>
            <ActionDropdown
              label="Mais ações"
              actions={manageMyTasksDropdownOptions}
              onSelect={(v) => onBulkAction && onBulkAction(v)}
              toggleDropdownStyle={{
                height: "40px",
                padding: "6px 10px",
              }}
            />
          </div>
        </div>

        <div className={styles.right}>
          <Button scheme="action" leftIcon={LuPlus} onClick={onCreateTask}>
            Criar Tarefa
          </Button>
        </div>
      </ToolbarRow>
    </BaseToolbar>
  );
};

export default MyTasksToolbar;
