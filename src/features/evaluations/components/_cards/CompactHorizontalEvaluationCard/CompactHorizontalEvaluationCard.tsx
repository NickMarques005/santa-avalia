import React, { ReactNode } from "react";
import clsx from "clsx";
import styles from "./CompactHorizontalEvaluationCard.module.scss";
import TextBadge from "@/shared/components/primitives/badge/TextBadge";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { useEvaluationStatusLabel } from "@/features/evaluations/hooks/useEvaluationStatusLabel";
import { CompactHorizontalEvaluationCardProps } from "./types";
import { MuiMenuOption } from "@/shared/mui/components/menu/MuiMenuDropdown/types";
import MuiMenuDropdown from "@/shared/mui/components/menu/MuiMenuDropdown";
import { FaStar, FaEye, FaPencil, FaTrash } from "react-icons/fa6";
import { RiFolderOpenFill } from "react-icons/ri";
const statusColors: Record<string, string> = {
  pending: styles.badgePending,
  completed: styles.badgeCompleted,
  not_evaluated: styles.badgeNotEvaluated,
  paused: styles.badgePaused
};
const CompactHorizontalEvaluationCard: React.FC<CompactHorizontalEvaluationCardProps> = ({
  evaluation,
  className,
  onClick,
  onView,
  onEdit,
  onDelete
}) => {
  const statusLabel = useEvaluationStatusLabel(evaluation.status);
  const menuOptions: MuiMenuOption[] = [];
  if (onView) {
    menuOptions.push({
      label: "Visualizar",
      icon: <FaEye color="currentColor" />,
      onClick: onView
    });
  }
  if (onEdit) {
    menuOptions.push({
      label: "Editar",
      icon: <FaPencil color="currentColor" />,
      onClick: onEdit
    });
  }
  if (onDelete) {
    menuOptions.push({
      label: "Excluir",
      icon: <FaTrash color="currentColor" />,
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
                        <MuiMenuDropdown options={menuOptions} />
                    </div>}
            </div>

            <div className={styles.bottomSection}>
                <div className={styles.metricsInfo}>
                    {evaluation.status !== "paused" ? <div className={styles.gradeContainer}>
                            <span className={styles.gradeLabel}>Nota</span>
                            <span className={styles.gradeValue}>
                                {evaluation.finalGrade.toFixed(1)}
                            </span>
                        </div> : <div className={styles.pendingContainer}>
                            <span className={styles.pendingLabel}>Em avaliação</span>
                        </div>}
                </div>
            </div>
        </div>;
};
export default CompactHorizontalEvaluationCard;