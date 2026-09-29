import React from "react";
import { LuListTodo, LuCalendar, LuPencil } from "react-icons/lu";
import RetractableSidebar from "@/shared/components/overlay/sidebar/RetractableSidebar";
import Button from "@/shared/components/controls/toggle/button/Button";
import CustomBadge from "@/shared/components/primitives/badge/CustomBadge";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import { taskPriorityMap } from "@/features/tasks/constants/task-priority.map";
import { taskStatusMap, taskDoneStatusInfo } from "@/features/tasks/constants/task-status.map";
import { getEventColorTint } from "@/features/tasks/constants/eventTaskColorPalette.constants";
import { getDueInfo } from "@/features/tasks/helpers/taskDue.helpers";
import { useTaskDetails } from "@/features/tasks/contexts/TaskDetailsContext";
import { useTaskDetailsBehavior } from "@/features/tasks/hooks/useTaskDetailsBehavior";
import { useTaskCardActions } from "@/features/tasks/hooks/useTaskCardActions";
import type { TaskCardActionValue } from "@/features/tasks/hooks/useTaskCardActions";
import TaskChecklistViewer from "./components/TaskChecklistViewer";
import type {
  AssignedTaskUser,
  ManualTask,
  ManualTaskStatus,
} from "@/features/tasks/types/task.types";
import type { AvatarGroupMember } from "@/shared/types/components/avatar.types";
import styles from "./TaskDetailsSidebar.module.scss";

const toAvatarGroupMember = (user: AssignedTaskUser): AvatarGroupMember => ({
  id: user.id,
  name: user.name,
  avatar: user.avatarUrl,
});

export interface TaskDetailsSidebarProps {
  onEdit: (task: ManualTask) => void;
  onMarkDone: (task: ManualTask) => void;
  onMarkTodo: (task: ManualTask) => void;
  onCancel: (task: ManualTask) => void;
  onRemove?: (task: ManualTask) => void;
}

interface TaskDetailsSidebarContentProps extends TaskDetailsSidebarProps {
  task: ManualTask;
  isOpen: boolean;
  onClose: () => void;
  onExited: () => void;
}

const TaskDetailsSidebarContent: React.FC<TaskDetailsSidebarContentProps> = ({
  task,
  isOpen,
  onClose,
  onExited,
  onEdit,
  onMarkDone,
  onMarkTodo,
  onCancel,
  onRemove,
}) => {
  const { checklist, taskStatus, toggleItem, isToggling, confirmationProps } =
    useTaskDetailsBehavior({ task });

  const priority = taskPriorityMap[task.priority ?? "medium"];
  const statusBadgeInfo =
    taskStatus === "todo"
      ? null
      : taskStatus === "done"
        ? taskDoneStatusInfo
        : taskStatusMap[taskStatus as Exclude<ManualTaskStatus, "done" | "todo">];
  const dueInfo = getDueInfo({ ...task, status: taskStatus });
  const eventTint = task.event ? getEventColorTint(task.event.id) : null;
  const assigneeMembers = task.assignees?.map(toAvatarGroupMember);

  // "Editar tarefa" já tem botão dedicado no footer — só as ações de
  // status/exclusão vão no dropdown aqui.
  const { actions, handleSelect } = useTaskCardActions({
    task: { ...task, status: taskStatus },
    onMarkDone,
    onMarkTodo,
    onCancel,
    onRemove,
  });

  return (
    <>
      <RetractableSidebar
        open={isOpen}
        onClose={onClose}
        onExited={onExited}
        title="Detalhes da tarefa"
        subtitle={task.scope === "personal" ? "Tarefa pessoal" : task.event?.label}
        icon={LuListTodo}
        footer={
          <div className={styles.footer}>
            <Button
              type="button"
              variant="outline"
              scheme="neutral"
              leftIcon={LuPencil}
              onClick={() => onEdit(task)}
            >
              Editar tarefa
            </Button>
            <ActionDropdown<TaskCardActionValue>
              iconOnly
              ariaLabel="Mais ações"
              buttonVariant="outline"
              buttonScheme="neutral"
              radius="circle"
              showChevron={false}
              onSelect={handleSelect}
              actions={actions}
            />
          </div>
        }
      >
        <div className={styles.content}>
          <div className={styles.header}>
            <h2 className={styles.title}>{task.title}</h2>
            <div className={styles.headerBadges}>
              {task.priority && (
                <CustomBadge label={priority.label} color={priority.color} bgColor={priority.bgColor} />
              )}
              {statusBadgeInfo && (
                <CustomBadge
                  label={statusBadgeInfo.label}
                  color={statusBadgeInfo.color}
                  bgColor={statusBadgeInfo.bgColor}
                />
              )}
              <span className={styles.dueText}>{dueInfo.text}</span>
            </div>
          </div>

          {task.event && eventTint && (
            <span
              className={styles.eventTag}
              style={{ background: eventTint.bg, color: eventTint.text }}
            >
              <LuCalendar size={11} />
              {task.event.label}
            </span>
          )}

          {task.description && <p className={styles.description}>{task.description}</p>}

          {assigneeMembers && assigneeMembers.length > 0 && (
            <div className={styles.section}>
              <span className={styles.sectionTitle}>Responsáveis pela conclusão</span>
              <AvatarGroup members={assigneeMembers} maxVisible={5} size={28} hasLabel />
            </div>
          )}

          {checklist.length > 0 && (
            <div className={styles.section}>
              <span className={styles.sectionTitle}>Checklist</span>
              <TaskChecklistViewer checklist={checklist} onToggle={toggleItem} disabled={isToggling} />
            </div>
          )}
        </div>
      </RetractableSidebar>

      <ConfirmationFloatingPanel {...confirmationProps} />
    </>
  );
};

const TaskDetailsSidebar: React.FC<TaskDetailsSidebarProps> = (props) => {
  const { isOpen, task, close, onExited } = useTaskDetails();

  if (!task) return null;

  return (
    <TaskDetailsSidebarContent
      key={task.id}
      task={task}
      isOpen={isOpen}
      onClose={close}
      onExited={onExited}
      {...props}
    />
  );
};

export default TaskDetailsSidebar;
