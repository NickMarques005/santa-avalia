// UrgentTaskItem.tsx
import React from "react";
import styles from "../../UrgentTasksSection.module.scss";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import CustomBadge from "@/shared/components/primitives/badge/CustomBadge";
import { LuCalendar } from "react-icons/lu";
import { MdOutlineTaskAlt } from "react-icons/md";
import { taskPriorityMap } from "@/features/tasks/constants/task-priority.map";
import type { ManualTask } from "@/features/tasks/types/task.types";
import { buildTaskContextSubtitle, formatUrgentDueLabel } from "../../../../helpers/taskOverview.helpers";

type ActionValue = "mark_done";

interface UrgentTaskItemProps {
  task: ManualTask;
  onMarkDone?: () => void;
  onClick?: () => void;
}

const UrgentTaskItem: React.FC<UrgentTaskItemProps> = ({ task, onMarkDone, onClick }) => {
  const priority = taskPriorityMap[task.priority ?? "medium"];

  return (
    <div className={styles.item} onClick={onClick} role="button" tabIndex={0}>
      <span className={styles.checkbox} />

      <div className={styles.textBlock}>
        <span className={styles.itemTitle}>{task.title}</span>
        <span className={styles.itemSubtitle}>{buildTaskContextSubtitle(task)}</span>
      </div>

      {task.priority && (
        <CustomBadge label={priority.label} color={priority.color} bgColor={priority.bgColor} size="sm" />
      )}

      <span className={styles.dueLabel}>
        <LuCalendar size={13} />
        {formatUrgentDueLabel(task.dueDate)}
      </span>

      <div onClick={(e) => e.stopPropagation()}>
        <ActionDropdown<ActionValue>
          iconOnly ariaLabel="Mais ações" buttonVariant="outline" buttonScheme="neutral"
          radius="circle" buttonSize="sm" showChevron={false}
          onSelect={(v) => { if (v === "mark_done") onMarkDone?.(); }}
          actions={[{ label: "Marcar como concluída", value: "mark_done", icon: MdOutlineTaskAlt }]}
        />
      </div>
    </div>
  );
};

export default UrgentTaskItem;