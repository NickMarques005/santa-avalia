import React from "react";
import clsx from "clsx";
import styles from "./CompactHorizontalEvaluationCard.module.scss";
import TextBadge from "@/shared/components/primitives/badge/TextBadge";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { useEvaluationStatusLabel } from "@/features/evaluations/hooks/useEvaluationStatusLabel";
import { CompactHorizontalEvaluationCardProps } from "./types";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { FaStar, FaEye, FaPencil, FaTrash } from "react-icons/fa6";
import { RiFolderOpenFill } from "react-icons/ri";
import { NO_GRADE_LABEL, formatFinalGrade, hasFinalGrade } from "@/shared/utils/points/formatFinalGrade";
const statusColors: Record<string, string> = {
  pending: styles.badgePending,
  completed: styles.badgeCompleted,
  not_evaluated: styles.badgeNotEvaluated
};
const CompactHorizontalEvaluationCard: React.FC<CompactHorizontalEvaluationCardProps> = ({
  evaluation,
  className,
  menuOptions: customMenuOptions,
  onClick,
  onView,
  onEdit,
  onDelete
}) => {
  const statusLabel = useEvaluationStatusLabel(evaluation.status);
  const menuOptions: ActionDropdownOption[] = customMenuOptions ? [...customMenuOptions] : [];
  if (onView && !customMenuOptions) {
    menuOptions.push({
      value: "view",
      label: "Visualizar",
      icon: FaEye,
      onClick: onView
    });
  }
  if (onEdit && !customMenuOptions) {
    menuOptions.push({
      value: "edit",
      label: "Editar",
      icon: FaPencil,
      onClick: onEdit
    });
  }
  if (onDelete && !customMenuOptions) {
    menuOptions.push({
      value: "delete",
      label: "Excluir",
      icon: FaTrash,
      onClick: onDelete,
      variant: "danger"
    });
  }
  return <div className={clsx(styles.card, className)} onClick={onClick}>
            <div className={styles.topSection}>
                <div className={styles.leftSection}>
                    <div className={styles.iconContainer}>
                        <FaStar size={26} color="#ffffff" />
                    </div>

                    <div className={styles.content}>
                        <div className={styles.titleContainer}>
                            <h3 className={styles.title} title={evaluation.title}>
                                {evaluation.title}
                            </h3>
                            <TextBadge text={statusLabel} className={clsx(styles.statusBadge, statusColors[evaluation.status])} />
                            {evaluation.discarded && <TextBadge text="Descartada" className={clsx(styles.statusBadge, styles.badgeNotEvaluated)} />}
                            {evaluation.lockedAt && !evaluation.discarded && <TextBadge text="Bloqueada" className={clsx(styles.statusBadge, styles.badgeNotEvaluated)} />}
                        </div>

                        <div className={styles.meta}>
                            <span className={styles.metaItem}>
                                <RiFolderOpenFill size={14} color="#6b7280" />
                                {evaluation.projectName}
                            </span>
                            {evaluation.updatedAt && <span className={styles.timeInfo}>
                                    {formatRelativeTimeFromNow(evaluation.updatedAt)}
                                </span>}
                        </div>
                    </div>
                </div>

                {menuOptions.length > 0 && <div className={styles.rightSection}>
                        <ActionDropdown
                          iconOnly
                          buttonVariant="ghost"
                          buttonScheme="neutral"
                          buttonSize="sm"
                          radius="circle"
                          showChevron={false}
                          actions={menuOptions}
                          ariaLabel="Menu de opções"
                        />
                    </div>}
            </div>

            <div className={styles.bottomSection}>
                <div className={styles.metricsInfo}>
                    {evaluation.status === "completed" ? <div className={styles.gradeContainer}>
                            <span className={styles.gradeLabel}>Nota</span>
                            <span className={styles.gradeValue}>
                                {hasFinalGrade(evaluation.finalGrade) ? formatFinalGrade(evaluation.finalGrade) : NO_GRADE_LABEL}
                            </span>
                        </div> : <div className={styles.pendingContainer}>
                            <span className={styles.pendingLabel}>{evaluation.status === "in_progress" ? "Em avaliação" : "Sem nota ainda"}</span>
                        </div>}
                </div>
            </div>
        </div>;
};
export default CompactHorizontalEvaluationCard;