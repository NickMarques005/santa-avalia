import React from "react";
import styles from "./EventTaskCard.module.scss";
import { FaCheck } from "react-icons/fa6";
import { LuRotateCcw, LuCircleX, LuTrash2, LuCalendar } from "react-icons/lu";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { taskPriorityMap } from "@/features/tasks/constants/task-priority.map";
import {
  taskStatusMap,
  taskDoneStatusInfo,
} from "@/features/tasks/constants/task-status.map";
import CustomBadge from "@/shared/components/primitives/badge/CustomBadge";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import { MdOutlineTaskAlt } from "react-icons/md";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import type {
  AssignedTaskUser,
  ManualTask,
  ManualTaskStatus,
} from "@/features/tasks/types/task.types";
import type { AvatarGroupMember } from "@/shared/types/components/avatar.types";
import { getEventColorTint } from "../../../constants/eventTaskColorPalette.constants";
import { getDueInfo, isTaskOverdue } from "../../../helpers/taskDue.helpers";

type ActionValue = "mark_done" | "mark_todo" | "cancel" | "remove";

const toAvatarGroupMember = (user: AssignedTaskUser): AvatarGroupMember => ({
  id: user.id,
  name: user.name,
  avatar: user.avatarUrl,
});

const DONE_PALETTES = ["done_red", "done_redLilac", "done_redPurple"] as const;
function paletteFor(id: string): (typeof DONE_PALETTES)[number] {
  const n = id.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
  return DONE_PALETTES[n % DONE_PALETTES.length];
}

export interface EventTaskCardProps {
  task: ManualTask;
  variant?: "list" | "grid";
  onClick?: (task: ManualTask) => void;
  onMarkDone?: (task: ManualTask) => void;
  onMarkTodo?: (task: ManualTask) => void;
  onCancel?: (task: ManualTask) => void;
  onRemove?: (task: ManualTask) => void;
}

const EventTaskCard: React.FC<EventTaskCardProps> = ({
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
  const avatarSize = isMobileDown ? 22 : isMobileLargeDown ? 24 : 28;
  const dueInfo = getDueInfo(task);
  const overdue = isTaskOverdue(task);
  const eventTint = task.event ? getEventColorTint(task.event.id) : null;
  const palette = paletteFor(task.id);

  const statusBadgeInfo =
    task.status === "todo"
      ? null
      : task.status === "done"
        ? taskDoneStatusInfo
        : taskStatusMap[
            task.status as Exclude<ManualTaskStatus, "done" | "todo">
          ];

  const categoryLabel = task.related?.label;
  const assigneeMembers = task.assignees?.map(toAvatarGroupMember);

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

  const EventTag = () =>
    task.event && eventTint ? (
      <span
        className={styles.eventTag}
        style={{ background: eventTint.bg, color: eventTint.text }}
      >
        <LuCalendar size={11} />
        {task.event.label}
      </span>
    ) : null;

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

  const ActionsMenu = () => (
    <div onClick={(e) => e.stopPropagation()}>
      <ActionDropdown<ActionValue>
        iconOnly
        ariaLabel="Mais ações"
        buttonVariant="outline"
        buttonScheme="neutral"
        radius="circle"
        buttonSize={isMobileLargeDown ? "xs" : "sm"}
        showChevron={false}
        onSelect={handleSelect}
        actions={actions}
      />
    </div>
  );

  const rootClass = [
    variant === "grid" ? styles.cardGrid : styles.cardList,
    isDone ? styles[palette] : "",
    overdue && !isDone ? styles.overdue : "",
  ].join(" ");

  if (variant === "grid") {
    return (
      <div
        className={rootClass}
        onClick={handleCardClick}
        role="button"
        tabIndex={0}
      >
        <div className={styles.gridTopRow}>
          <div className={styles.checkWrap}>
            <CheckIcon />
          </div>
          <ActionsMenu />
        </div>

        <div className={styles.content}>
          <h5 className={styles.title}>{task.title}</h5>
          <Badges />
          <EventTag />
          {task.description && (
            <p className={styles.description}>{task.description}</p>
          )}
        </div>

        <div className={styles.gridFooter}>
          <div className={styles.footerLeft}>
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
          {assigneeMembers && assigneeMembers.length > 0 && (
            <AvatarGroup
              members={assigneeMembers}
              maxVisible={3}
              size={avatarSize}
              hasLabel={false}
            />
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      className={rootClass}
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
    >
      <div className={styles.checkWrap}>
        <CheckIcon />
      </div>

      <div className={styles.mainContent}>
        <h2 className={styles.title}>{task.title}</h2>
        <Badges />
        <EventTag />
        {task.description && (
          <p className={styles.description}>{task.description}</p>
        )}
      </div>

      <div className={styles.metaRow}>
        <div className={styles.metaColumn}>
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

        {assigneeMembers && assigneeMembers.length > 0 && (
          <AvatarGroup
            members={assigneeMembers}
            maxVisible={3}
            size={avatarSize}
            hasLabel={false}
          />
        )}

        <ActionsMenu />
      </div>
    </div>
  );
};

export default EventTaskCard;
