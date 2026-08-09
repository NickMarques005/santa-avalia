import React from "react";
import clsx from "clsx";
import styles from "./EvaluationCard.module.scss";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import CustomBadge from "@/shared/components/primitives/badge/CustomBadge";
import {
  LuFolder,
  LuCalendar,
  LuExternalLink,
  LuFileChartColumn,
  LuUser,
} from "react-icons/lu";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { useEvaluationStatusLabel } from "@/features/evaluations/hooks/useEvaluationStatusLabel";
import type { BaseEvaluationItem } from "@/features/evaluations/types/evaluation.item.types";
import { getEvaluationDueInfo } from "../../../helpers/evaluationDue.helpers";
import { getEventColorTint } from "@/features/tasks/constants/eventTaskColorPalette.constants";
import {
  getGradeTone,
  gradeToneColors,
} from "../../../constants/evaluationGradeTone.config";
import { TbStar } from "react-icons/tb";
import { evaluationStatusColors } from "../../../constants/evaluationStatusColor.config";

type ActionValue = "open" | "view_rubric" | "export_one";

export interface EvaluationCardProps {
  evaluation: BaseEvaluationItem;
  variant?: "grid" | "list";
  onClick?: (evaluation: BaseEvaluationItem) => void;
  onExportOne?: (evaluation: BaseEvaluationItem) => void;
}

const EvaluationCard: React.FC<EvaluationCardProps> = ({
  evaluation,
  variant = "grid",
  onClick,
  onExportOne,
}) => {
  const status = evaluation.status ?? "not_evaluated";
  const statusLabel = useEvaluationStatusLabel(status);
  const statusColors = evaluationStatusColors[status];
  const eventTint = getEventColorTint(evaluation.eventId);
  const dueInfo = getEvaluationDueInfo(evaluation);
  const gradeTone = getGradeTone(evaluation.finalGrade, status);
  const gradeColors = gradeToneColors[gradeTone];
  const isPending = status === "paused" || status === "in_progress";
  const isUnscored =
    status === "not_evaluated" ||
    status === "no_show" ||
    status === "available";
  const gradeLabel = isPending
    ? "Em avaliação"
    : isUnscored
      ? "Não avaliada"
      : evaluation.finalGrade?.toFixed(1);

  const handleSelect = (value: ActionValue) => {
    if (value === "open") onClick?.(evaluation);
    if (value === "export_one") onExportOne?.(evaluation);
    if (value === "view_rubric") console.log("Ver rubrica", evaluation.id);
  };

  const actionsDropdown = (
    <div onClick={(e) => e.stopPropagation()}>
      <ActionDropdown<ActionValue>
        iconOnly
        ariaLabel="Mais ações"
        buttonVariant="outline"
        buttonScheme="neutral"
        radius="circle"
        buttonSize="sm"
        showChevron={false}
        onSelect={handleSelect}
        actions={[
          { label: "Abrir avaliação", value: "open", icon: LuExternalLink },
          {
            label: "Ver rubrica",
            value: "view_rubric",
            icon: LuFileChartColumn,
          },
          {
            label: "Exportar esta avaliação",
            value: "export_one",
            icon: LuFileChartColumn,
          },
        ]}
      />
    </div>
  );

  const gradeBadge = (
    <span
      className={clsx(
        styles.gradeBadge,
        (isPending || isUnscored) && styles.gradeBadgeNeutral,
      )}
      style={
        !isPending && !isUnscored
          ? {
              background: gradeColors.bg,
              color: gradeColors.text,
              borderColor: gradeColors.text + "40",
            }
          : undefined
      }
    >
      {gradeLabel}
    </span>
  );

  if (variant === "list") {
    return (
      <div
        className={styles.listCard}
        onClick={() => onClick?.(evaluation)}
        role="button"
        tabIndex={0}
      >
        <div className={styles.listIconWrap}>
          <TbStar size={18} color="#fff" />
        </div>

        <div className={styles.listMain}>
          <div className={styles.listRowTop}>
            <h3 className={styles.listTitle} title={evaluation.title}>
              {evaluation.title}
            </h3>
            <CustomBadge
              label={statusLabel}
              color={statusColors.text}
              bgColor={statusColors.bg}
              size="sm"
              className={styles.listStatusBadge}
            />
            <div className={styles.listContextGroup}>
              <div className={styles.contextRow}>
                <LuFolder size={13} className={styles.contextIcon} />
                <span className={styles.listContextText}>
                  {evaluation.projectName}
                </span>
              </div>
              <div className={styles.contextRow}>
                <LuCalendar
                  size={13}
                  className={styles.contextIcon}
                  style={{ color: eventTint.text }}
                />
                <span
                  className={styles.listContextText}
                  style={{ color: eventTint.text }}
                >
                  {evaluation.eventName}
                </span>
              </div>
            </div>
          </div>

          <div className={styles.listRowBottom}>
            <div className={styles.listEvaluator}>
              <div className={styles.evaluatorAvatar}>
                {evaluation.evaluator.avatarUrl ? (
                  <img
                    src={evaluation.evaluator.avatarUrl}
                    alt=""
                    className={styles.evaluatorAvatarImg}
                  />
                ) : (
                  <span className={styles.evaluatorAvatarFallback}>
                    <LuUser size={12} />
                  </span>
                )}
              </div>
              <span className={styles.evaluatorName}>
                {evaluation.evaluator.name}
              </span>
            </div>

            <div className={styles.listInlineMeta}>
              <span className={styles.metaLabel}>Nota</span>
              {gradeBadge}
            </div>

            <div className={styles.listInlineMeta}>
              <span className={styles.metaLabel}>Prazo</span>
              <span
                className={clsx(
                  styles.dueBadge,
                  styles[`due_${dueInfo.tone}`],
                )}
              >
                {dueInfo.text}
              </span>
            </div>

            <span className={styles.listUpdatedAt}>
              {isPending ? "Iniciado" : "Avaliado"}{" "}
              {formatRelativeTimeFromNow(evaluation.updatedAt)}
            </span>
          </div>
        </div>

        {actionsDropdown}
      </div>
    );
  }

  return (
    <div
      className={styles.card}
      onClick={() => onClick?.(evaluation)}
      role="button"
      tabIndex={0}
    >
      <div className={styles.header}>
        <div className={styles.iconWrap}>
          <TbStar size={26} color="#fff" />
        </div>

        <div className={styles.titleBlock}>
          <h3 className={styles.title} title={evaluation.title}>
            {evaluation.title}
          </h3>
          <CustomBadge
            label={statusLabel}
            color={statusColors.text}
            bgColor={statusColors.bg}
            size="sm"
            className={styles.statusBadge}
          />
        </div>

        {actionsDropdown}
      </div>

      <hr className={styles.divider} />

      <div className={styles.body}>
        <div className={styles.contextRow}>
          <LuFolder size={13} className={styles.contextIcon} />
          <span className={styles.contextText}>{evaluation.projectName}</span>
        </div>
        <div className={styles.contextRow}>
          <LuCalendar
            size={13}
            className={styles.contextIcon}
            style={{ color: eventTint.text }}
          />
          <span
            className={styles.contextText}
            style={{ color: eventTint.text }}
          >
            {evaluation.eventName}
          </span>
        </div>

        <div className={styles.evaluatorRow}>
          <div className={styles.evaluatorAvatar}>
            {evaluation.evaluator.avatarUrl ? (
              <img
                src={evaluation.evaluator.avatarUrl}
                alt=""
                className={styles.evaluatorAvatarImg}
              />
            ) : (
              <span className={styles.evaluatorAvatarFallback}>
                <LuUser size={12} />
              </span>
            )}
          </div>
          <span className={styles.evaluatorName}>
            {evaluation.evaluator.name}
          </span>
        </div>

        <div className={styles.metaRow}>
          <div className={styles.metaCell}>
            <span className={styles.metaLabel}>Nota final</span>
            {gradeBadge}
          </div>

          <div className={styles.metaCell}>
            <span className={styles.metaLabel}>Prazo</span>
            <span
              className={clsx(styles.dueBadge, styles[`due_${dueInfo.tone}`])}
            >
              {dueInfo.text}
            </span>
          </div>
        </div>
      </div>

      <div className={styles.footer}>
        {isPending ? "Iniciado" : "Avaliado"}{" "}
        {formatRelativeTimeFromNow(evaluation.updatedAt)}
      </div>
    </div>
  );
};

export default EvaluationCard;