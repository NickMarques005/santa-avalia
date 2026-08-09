import React from "react";
import styles from "./MyTaskCard.module.scss";
import { FaCheck } from "react-icons/fa6";
import { LuRotateCcw, LuCircleX, LuTrash2 } from "react-icons/lu";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { taskPriorityMap } from "@/features/tasks/constants/task-priority.map";
import {
  taskStatusMap,
  taskDoneStatusInfo,
} from "@/features/tasks/constants/task-status.map";
import CustomBadge from "@/shared/components/primitives/badge/CustomBadge";
import { MdOutlineTaskAlt } from "react-icons/md";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import type {
  ManualTask,
  ManualTaskStatus,
} from "@/features/tasks/types/task.types";
import { getDueInfo } from "../../../helpers/taskDue.helpers";

type ActionValue = "mark_done" | "mark_todo" | "cancel" | "remove";

export interface MyTaskCardProps {
  task: ManualTask;
  variant?: "list" | "grid";
  onClick?: (task: ManualTask) => void;
  onMarkDone?: (task: ManualTask) => void;
  onMarkTodo?: (task: ManualTask) => void;
  onCancel?: (task: ManualTask) => void;
  onRemove?: (task: ManualTask) => void;
}

const MyTaskCard: React.FC<MyTaskCardProps> = ({
  task,
  variant = "list",
  onClick,
  onMarkDone,
  onMarkTodo,
  onCancel,
  onRemove,
}) => {
  const isDone = task.status === "done";
  const priority = taskPriorityMap[task.priority ?? "medium"];
  const pendingStatus = !isDone
    ? taskStatusMap[task.status as Exclude<typeof task.status, "done">]
    : null;
  const { isMobileLargeDown, isMobileDown } = useResponsive();
  const badgeSize = isMobileDown ? "xs" : isMobileLargeDown ? "sm" : "md";
  const dueInfo = getDueInfo(task);

  const statusBadgeInfo =
    task.status === "todo"
      ? null
      : task.status === "done"
        ? taskDoneStatusInfo
        : taskStatusMap[
            task.status as Exclude<ManualTaskStatus, "done" | "todo">
          ];

  // Fonte provisória da tag de categoria — trocar se vocês criarem task.tags
  const categoryLabel = task.related?.label;

  const handleCardClick = () => onClick?.(task);
  const handleSelect = (value: ActionValue) => {
    if (value === "mark_done") onMarkDone?.(task);
    if (value === "mark_todo") onMarkTodo?.(task);
    if (value === "cancel") onCancel?.(task);
    if (value === "remove") onRemove?.(task);
  };

  const actions = [
    ...(task.status !== "done"
      ? [
          {
            label: "Marcar como concluída",
            value: "mark_done" as const,
            icon: MdOutlineTaskAlt,
          },
        ]
      : [
          {
            label: "Reabrir tarefa",
            value: "mark_todo" as const,
            icon: LuRotateCcw,
          },
        ]),
    ...(task.status !== "cancelled"
      ? [
          {
            label: "Cancelar tarefa",
            value: "cancel" as const,
            icon: LuCircleX,
          },
        ]
      : []),
    ...(onRemove
      ? [
          {
            label: "Excluir tarefa",
            value: "remove" as const,
            icon: LuTrash2,
            variant: "danger" as const,
          },
        ]
      : []),
  ];

  const CheckIcon = () =>
    isDone ? (
      <div className={styles.checkIconDone}>
        <div className={styles.checkIconInner}>
          <FaCheck size={16} color="#fff" />
        </div>
      </div>
    ) : (
      <div
        className={styles.checkIconPending}
        style={{ borderColor: `${pendingStatus?.color}40` }}
      >
        {pendingStatus && (
          <pendingStatus.icon size={15} color={pendingStatus.color} />
        )}
      </div>
    );

  const Badges = () => (
    <div className={styles.badgeRow}>
      {task.priority && (
        <CustomBadge
          label={priority.label}
          color={priority.color}
          bgColor={priority.bgColor}
          size={badgeSize}
        />
      )}
      {categoryLabel && (
        <CustomBadge
          label={categoryLabel}
          color="#4b5563"
          bgColor="#f3f4f6"
          size={badgeSize}
        />
      )}
    </div>
  );

  const MetaColumn = () => (
    <div className={styles.metaColumn}>
      {statusBadgeInfo && (
        <CustomBadge
          label={statusBadgeInfo.label}
          color={statusBadgeInfo.color}
          bgColor={statusBadgeInfo.bgColor}
          size={badgeSize}
        />
      )}
      <span className={`${styles.dueText} ${styles[`due_${dueInfo.tone}`]}`}>
        {dueInfo.text}
      </span>
    </div>
  );

  const ActionsMenu = () => (
    <div onClick={(e) => e.stopPropagation()}>
      <ActionDropdown<ActionValue>
        iconOnly
        ariaLabel="Mais ações"
        buttonVariant="ghost"
        buttonScheme="neutral"
        radius="circle"
        buttonSize={isMobileLargeDown ? "xs" : "sm"}
        showChevron={false}
        onSelect={handleSelect}
        actions={actions}
      />
    </div>
  );

  if (variant === "grid") {
    return (
      <div
        className={`${styles.cardGrid} ${isDone ? styles.done : ""}`}
        onClick={handleCardClick}
        role="button"
        tabIndex={0}
      >
        <div className={styles.gridTopRow}>
          <CheckIcon />
          <ActionsMenu />
        </div>

        <div className={styles.content}>
          <h5 className={styles.title}>{task.title}</h5>
          <Badges />
          {task.description && (
            <p className={styles.description}>{task.description}</p>
          )}
        </div>

        <div className={styles.gridFooter}>
          {statusBadgeInfo && (
            <CustomBadge
              label={statusBadgeInfo.label}
              color={statusBadgeInfo.color}
              bgColor={statusBadgeInfo.bgColor}
              size={badgeSize}
            />
          )}
          <span
            className={`${styles.dueText} ${styles[`due_${dueInfo.tone}`]}`}
          >
            {dueInfo.text}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`${styles.cardList} ${isDone ? styles.done : ""}`}
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
    >
      <CheckIcon />

      <div className={styles.mainContent}>
        <h2 className={styles.title}>{task.title}</h2>
        <Badges />
        {task.description && (
          <p className={styles.description}>{task.description}</p>
        )}
      </div>

      <MetaColumn />
      <ActionsMenu />
    </div>
  );
};

export default MyTaskCard;
