import React from "react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";
import styles from "./DefaultTaskCard.module.scss";
import { FaCheck } from "react-icons/fa6";
import { LuCalendar, LuRotateCcw, LuCircleX, LuTrash2 } from "react-icons/lu";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { taskPriorityMap } from "@/features/tasks/constants/task-priority.map";
import {
  taskStatusMap,
  taskDoneStatusInfo,
} from "@/features/tasks/constants/task-status.map";
import { DefaultTaskCardProps } from "./types";
import type {
  AssignedTaskUser,
  ManualTaskStatus,
} from "@/features/tasks/types/task.types";
import type { AvatarGroupMember } from "@/shared/types/components/avatar.types";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import CustomBadge from "@/shared/components/primitives/badge/CustomBadge";
import { MdOutlineTaskAlt } from "react-icons/md";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";

const toAvatarGroupMember = (user: AssignedTaskUser): AvatarGroupMember => ({
  id: user.id,
  name: user.name,
  avatar: user.avatarUrl,
});

type ActionValue = "mark_done" | "mark_todo" | "cancel" | "remove";

const DefaultTaskCard: React.FC<DefaultTaskCardProps> = ({
  task,
  variant = "grid",
  onClick,
  onMarkDone,
  onMarkTodo,
  onCancel,
  onRemove,
}) => {
  const isDone = task.status === "done";
  const priority = taskPriorityMap[task.priority ?? "medium"];
  const status = !isDone
    ? taskStatusMap[task.status as Exclude<typeof task.status, "done">]
    : null;
  const { isMobileLargeDown, isMobileDown } = useResponsive();

  const dueText = task.dueDate
    ? format(new Date(task.dueDate), "d 'de' MMM", { locale: ptBR })
    : "Sem prazo";

  const assigneeMembers = task.assignees?.map(toAvatarGroupMember);
  const avatarSize = isMobileDown ? 20 : isMobileLargeDown ? 22 : 26;
  const badgeSize = isMobileDown ? "xs" : isMobileLargeDown ? "sm" : "md";

  const statusBadgeInfo =
    task.status === "todo"
      ? null
      : task.status === "done"
        ? taskDoneStatusInfo
        : taskStatusMap[
            task.status as Exclude<ManualTaskStatus, "done" | "todo">
          ];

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
            hasBottomDivider: task.status === "cancelled",
          },
        ]
      : []),
  ];

  const CheckIcon = () =>
    isDone ? (
      <div className={styles.checkIconDone}>
        <div className={styles.checkIconInner}>
          <FaCheck size={18} color="#fff" />
        </div>
      </div>
    ) : (
      <div
        className={styles.checkIconPending}
        style={{ borderColor: `${status?.color}40` }}
      >
        {status && <status.icon size={16} color={status.color} />}
      </div>
    );

  const paletteFor = (id: string) => {
    const n = id.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    const idx = n % 3;
    return idx === 0 ? "red" : idx === 1 ? "redLilac" : "redPurple";
  };
  const palette = paletteFor(task.id);

  const Badges = () => (
    <div className={styles.badgeContainer}>
      {task.priority && (
        <CustomBadge
          label={priority.label}
          color={priority.color}
          bgColor={priority.bgColor}
          size={badgeSize}
        />
      )}
      {statusBadgeInfo && (
        <CustomBadge
          label={statusBadgeInfo.label}
          color={statusBadgeInfo.color}
          bgColor={statusBadgeInfo.bgColor}
          size={badgeSize}
        />
      )}
    </div>
  );

  if (variant === "list") {
    return (
      <div
        className={`${styles.cardList} ${isDone ? styles[`done_${palette}`] : ""}`}
        onClick={handleCardClick}
        role="button"
        tabIndex={0}
      >
        <div className={styles.checkWrap}>
          <CheckIcon />
        </div>

        <div className={styles.bodyList}>
          <div className={styles.rowTop}>
            <div className={styles.titleContainer}>
              <h2 className={styles.title}>{task.title}</h2>
              <Badges />
            </div>

            <div
              className={styles.rightTop}
              onClick={(e) => e.stopPropagation()}
            >
              <ActionDropdown<ActionValue>
                iconOnly
                ariaLabel="Mais ações"
                buttonVariant="ghost"
                buttonScheme="neutral"
                radius="circle"
                buttonSize={isMobileLargeDown ? "xs" : "sm"}
                showChevron={false}
                dropdownMaxWidth={400}
                onSelect={handleSelect}
                actions={actions}
              />
            </div>
          </div>

          {task.description && (
            <div className={styles.desc}>{task.description}</div>
          )}

          <div className={styles.rowBottom}>
            <div className={styles.meta}>
              <span className={styles.due}>
                <LuCalendar size={13} color="#6b7280" />
                {dueText}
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
      </div>
    );
  }

  return (
    <div
      className={`${styles.cardGrid} ${isDone ? styles[`done_${palette}`] : ""}`}
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
    >
      <div className={styles.gridTopRow}>
        <CheckIcon />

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
            dropdownMaxWidth={400}
            actions={actions}
          />
        </div>
      </div>

      <div className={styles.taskContent}>
        <div className={styles.taskHeader}>
          <h5 className={styles.taskTitle}>{task.title}</h5>
          <Badges />
        </div>

        {task.description && (
          <p className={styles.taskDescription}>{task.description}</p>
        )}

        <div className={styles.taskFooter}>
          <span className={styles.taskDueDate}>
            <LuCalendar size={13} color="#6b7280" />
            {dueText}
          </span>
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
    </div>
  );
};

export default DefaultTaskCard;
