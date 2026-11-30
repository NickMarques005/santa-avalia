import React from "react";
import clsx from "clsx";
import { useNavigate } from "react-router-dom";
import { LuExternalLink, LuFileText, LuFolderOpen, LuLink, LuTriangleAlert } from "react-icons/lu";
import { getThemeColor } from "@/features/form-builder/constants/form.theme.map.colors";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import ControlTooltipWrapper from "@/shared/mui/components/tooltip/ControlTooltipWrapper";
import { useCurrentEditEvent } from "@/features/events/subfeatures/edit/contexts/CurrentEditEventContext";
import { useFormBuilderNavigation } from "@/shared/hooks/navigation/nav-types/useFormBuilderNavigation";
import {
  buildFormDetailPath,
  buildProjectFormLinkDetailPath,
} from "@/shared/constants/paths/app/event/currentEventResourcePaths";
import styles from "./FormAssignmentSessionCard.module.scss";
import { FormAssignmentSessionCardProps } from "./types";

type CardActionValue = "view-form" | "open-builder" | "view-link";

const FormAssignmentSessionCard: React.FC<FormAssignmentSessionCardProps> = ({
  item,
  trailingSlot,
  topHandleSlot,
  compact = false,
  className,
  showAssignedBadge = false,
  isEditMode = false,
  hasScheduleConflict = false,
}) => {
  const navigate = useNavigate();
  const { eventId } = useCurrentEditEvent();
  const { navigateToBuildFormRoot } = useFormBuilderNavigation();

  const isAssigned = showAssignedBadge && item.currentSessionId != null;
  const themeColor = item.formThemeColor
    ? getThemeColor(item.formThemeColor)
    : "#94a3b8";

  const handleSelectAction = (value: CardActionValue) => {
    if (!eventId) return;
    if (value === "view-form") navigate(buildFormDetailPath(eventId, item.formId));
    if (value === "open-builder") navigateToBuildFormRoot(item.formId);
    if (value === "view-link")
      navigate(buildProjectFormLinkDetailPath(eventId, item.assignmentId));
  };

  return (
    <div
      className={clsx(
        styles.card,
        compact && styles.compact,
        isAssigned && styles.assigned,
        className,
      )}
    >
      {topHandleSlot && <div className={styles.topHandle}>{topHandleSlot}</div>}

      <div className={styles.row}>
        <div className={styles.infoContainer}>
          <div
            className={styles.iconWrap}
            style={{ "--theme-color": themeColor } as React.CSSProperties}
          >
            {item.formSnapshotUrl ? (
              <img
                src={item.formSnapshotUrl}
                alt=""
                className={styles.snapshotImg}
              />
            ) : (
              <LuFileText />
            )}
          </div>

          <div className={styles.info}>
            <h2 className={styles.formTitle} title={item.formTitle}>
              {item.formTitle}
            </h2>
            <div className={styles.metaRow}>
              <span className={styles.projectName} title={item.projectName}>
                {item.projectName}
              </span>
              {item.relativeWeight != null && (
                <>
                  <span className={styles.metaDot}>·</span>
                  <span className={styles.metaItem}>
                    Peso {item.relativeWeight}
                  </span>
                </>
              )}
              <span
                className={clsx(
                  styles.accessBadge,
                  item.accessMode === "open"
                    ? styles.accessOpen
                    : styles.accessRestricted,
                )}
              >
                {item.accessMode === "open" ? "Aberto" : "Restrito"}
              </span>
              {isAssigned && (
                <span className={styles.assignedBadge}>Já designado</span>
              )}
              {hasScheduleConflict && (
                <ControlTooltipWrapper title="Horário de avaliador fora da janela desta sessão">
                  <span className={styles.scheduleConflictBadge}>
                    <LuTriangleAlert size={12} />
                  </span>
                </ControlTooltipWrapper>
              )}
            </div>
          </div>
        </div>

        {trailingSlot && <div className={styles.trailingContainer}>{trailingSlot}</div>}

        {!isEditMode && (
          <div className={styles.actionsContainer}>
            <ActionDropdown<CardActionValue>
              iconOnly
              buttonVariant="ghost"
              buttonScheme="neutral"
              buttonSize="sm"
              showChevron={false}
              disabled={!eventId}
              actions={[
                { value: "view-form", label: "Ver Formulário", icon: LuFolderOpen },
                {
                  value: "open-builder",
                  label: "Abrir no construtor",
                  icon: LuExternalLink,
                },
                { value: "view-link", label: "Ver vínculo", icon: LuLink },
              ]}
              onSelect={handleSelectAction}
              ariaLabel={`Ações de ${item.formTitle}`}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default FormAssignmentSessionCard;
