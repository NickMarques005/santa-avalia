import React, { useState } from "react";
import clsx from "clsx";
import { useNavigate } from "react-router-dom";
import {
  LuCheck,
  LuChevronDown,
  LuChevronRight,
  LuFolderOpen,
  LuTrash2,
} from "react-icons/lu";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { buildProjectDetailPath } from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import styles from "./ProjectAssignableGroupCard.module.scss";
import { ProjectAssignableGroupCardProps } from "./types";
import { TbFolderOpen } from "react-icons/tb";

type GroupActionValue = "view-project" | "remove-all-in-session";

const ProjectAssignableGroupCard: React.FC<ProjectAssignableGroupCardProps> = ({
  group,
  renderAssignment,
  headerTrailingSlot,
  topHandleSlot,
  defaultExpanded = true,
  isFullyAssigned = false,
  onRemoveAllInSession,
  isRemovingAllInSession = false,
  className,
  isEditMode = false,
}) => {
  const [expanded, setExpanded] = useState(defaultExpanded);
  const navigate = useNavigate();
  const { eventId } = useCurrentEditEvent();

  const handleSelectAction = (value: GroupActionValue) => {
    if (value === "view-project") {
      if (!eventId) return;
      navigate(buildProjectDetailPath(eventId, group.projectId));
    }
    if (value === "remove-all-in-session") onRemoveAllInSession?.();
  };

  // "Ver Projeto" só faz sentido fora do board (isEditMode navega pra
  // longe do drag-and-drop em andamento); "remover desta sessão" só existe
  // quando o caller passa onRemoveAllInSession (só a instância dentro de
  // uma SessionColumn passa isso — a da sidebar não tem uma sessão pra
  // escopar a remoção).
  const actions: ActionDropdownOption<GroupActionValue>[] = [];
  if (!isEditMode) {
    actions.push({ value: "view-project", label: "Ver Projeto", icon: LuFolderOpen });
  }
  if (onRemoveAllInSession) {
    actions.push({
      value: "remove-all-in-session",
      label: "Remover todos os itens desse projeto",
      icon: LuTrash2,
      variant: "danger",
      disabled: isRemovingAllInSession,
    });
  }

  return (
    <div className={clsx(styles.group, isFullyAssigned && styles.fullyAssigned, className)}>
      {topHandleSlot && <div className={styles.topHandle}>{topHandleSlot}</div>}

      <div className={styles.header}>
        <div
          className={styles.headerMain}
          role="button"
          tabIndex={0}
          aria-expanded={expanded}
          onClick={() => setExpanded((prev) => !prev)}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setExpanded((prev) => !prev);
            }
          }}
        >
          <div className={styles.headerControls}>
            <IconToggleButton
              icon={expanded ? LuChevronDown : LuChevronRight}
              ariaLabel={expanded ? "Recolher projeto" : "Expandir projeto"}
              variant="ghost"
              scheme="neutral"
              radius="circle"
              onClick={(e) => {
                e.stopPropagation();
                setExpanded((prev) => !prev);
              }}
            />
            <div className={styles.projectIdentity}>
              {group.projectAvatarUrl ? (
                <img
                  src={group.projectAvatarUrl}
                  alt=""
                  className={styles.avatarImg}
                />
              ) : (
                <span className={styles.avatarFallback}>
                  <TbFolderOpen />
                </span>
              )}
              <div className={styles.projectInfo}>
                <h2 className={styles.projectName} title={group.projectName}>
                  {group.projectName}
                </h2>
                <span className={styles.count}>
                  {group.assignments.length} formulário
                  {group.assignments.length === 1 ? "" : "s"}
                </span>
                {isFullyAssigned && (
                  <span className={styles.fullyAssignedBadge}>
                    <LuCheck size={12} />
                    Tudo designado
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>

        {headerTrailingSlot && (
          <div className={styles.trailing}>{headerTrailingSlot}</div>
        )}

        {actions.length > 0 && (
          <div className={styles.actionsContainer}>
            <ActionDropdown<GroupActionValue>
              iconOnly
              buttonVariant="ghost"
              buttonScheme="neutral"
              buttonSize="sm"
              dropdownMaxWidth={400}
              showChevron={false}
              disabled={!isEditMode && !eventId}
              actions={actions}
              onSelect={handleSelectAction}
              ariaLabel={`Ações de ${group.projectName}`}
            />
          </div>
        )}
      </div>

      {expanded && (
        <div className={styles.children}>
          {group.assignments.map((item) => (
            <React.Fragment key={item.assignmentId}>
              {renderAssignment(item)}
            </React.Fragment>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectAssignableGroupCard;
