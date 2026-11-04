import React from "react";
import clsx from "clsx";
import styles from "./EvaluationCard.module.scss";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import Button from "@/shared/components/controls/toggle/button/Button/Button";
import GenericProgressBar from "@/shared/components/feedback/progress-bar/GenericProgressBar";
import {
  LuFolder,
  LuTrophy,
  LuClipboardList,
  LuCalendar,
  LuCalendarClock,
  LuClock,
  LuExternalLink,
  LuFileChartColumn,
  LuPlay,
  LuEye,
  LuPencil,
  LuClockAlert,
} from "react-icons/lu";
import { TbStar } from "react-icons/tb";
import type { IconType } from "react-icons";
import { formatDateCustom, formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { getThemeColor } from "@/features/form-builder/constants/form.theme.map.colors";
import type { BaseEvaluationItem } from "@/features/evaluations/types/evaluation.item.types";
import { getEvaluationDueInfo } from "../../../helpers/evaluationDue.helpers";
import { getEventColorTint } from "@/features/tasks/constants/eventTaskColorPalette.constants";
import {
  getGradeTone,
  gradeToneColors,
} from "../../../constants/evaluationGradeTone.config";
import {
  NO_GRADE_LABEL,
  formatFinalGrade,
  hasFinalGrade,
} from "@/shared/utils/points/formatFinalGrade";

type ActionValue = "open" | "export_one";

export interface EvaluationCardProps {
  evaluation: BaseEvaluationItem;
  variant?: "grid" | "list";
  onClick?: (evaluation: BaseEvaluationItem) => void;
  onExportOne?: (evaluation: BaseEvaluationItem) => void;
}

const PROGRESS_COLOR = "#c8102e";

const EvaluationCard: React.FC<EvaluationCardProps> = ({
  evaluation,
  variant = "grid",
  onClick,
  onExportOne,
}) => {
  const status = evaluation.status ?? "not_evaluated";
  const eventTint = getEventColorTint(evaluation.eventId);
  const dueInfo = getEvaluationDueInfo(evaluation);
  const isCompleted = status === "completed";
  const isScheduled = status === "scheduled";
  const hasGrade = isCompleted && hasFinalGrade(evaluation.finalGrade);
  const gradeColors =
    gradeToneColors[
      getGradeTone(evaluation.finalGrade, status, evaluation.finalPercentage)
    ];

  const total = evaluation.questionsTotal ?? 0;
  const answered = isCompleted
    ? total
    : Math.min(evaluation.answeredCount ?? 0, total);
  const progressPct = total > 0 ? (answered / total) * 100 : 0;

  // Só o que dá para fazer agora ganha o botão cheio; o resto é secundário para não virar um bloco vermelho na lista.
  const cta: {
    label: string;
    icon: IconType;
    variant: "filled" | "outline" | "ghost";
    scheme?: "neutral";
  } =
    status === "in_progress"
      ? { label: "Continuar avaliação", icon: LuPencil, variant: "filled" }
      : status === "available" || status === "overdue"
        ? { label: "Iniciar avaliação", icon: LuPlay, variant: "filled" }
        : isScheduled
          ? { label: "Ver detalhes", icon: LuEye, variant: "outline" }
          : isCompleted
            ? { label: "Ver avaliação", icon: LuEye, variant: "outline" }
            : {
                label: "Abrir avaliação",
                icon: LuExternalLink,
                variant: "ghost",
                scheme: "neutral",
              };

  const handleSelect = (value: ActionValue) => {
    if (value === "open") onClick?.(evaluation);
    if (value === "export_one") onExportOne?.(evaluation);
  };

  const renderActions = (overMedia: boolean) => (
    <div onClick={(e) => e.stopPropagation()}>
      <ActionDropdown<ActionValue>
        iconOnly
        ariaLabel="Mais ações"
        buttonVariant="filled"
        buttonScheme="white"
        radius="circle"
        buttonSize="sm"
        showChevron={false}
        toggleDropdownClassName={overMedia ? styles.glassToggle : undefined}
        onSelect={handleSelect}
        actions={[
          { label: "Ver detalhes", value: "open", icon: LuExternalLink },
          ...(onExportOne
            ? [
                {
                  label: "Exportar esta avaliação",
                  value: "export_one" as const,
                  icon: LuFileChartColumn,
                },
              ]
            : []),
        ]}
      />
    </div>
  );

  // Identidade do formulário: cor do tema + se pontua ou é só coleta de respostas.
  const hasScoring = evaluation.hasScoring;
  const formBadge =
    evaluation.formThemeColor || hasScoring !== undefined ? (
      <span
        className={styles.formBadge}
        title={`Formulário ${hasScoring ? "com pontuação" : "apenas para coleta de respostas"}`}
      >
        {evaluation.formThemeColor && (
          <span
            className={styles.formDot}
            style={{ background: getThemeColor(evaluation.formThemeColor) }}
            aria-hidden="true"
          />
        )}
        {hasScoring !== undefined &&
          (hasScoring ? (
            <>
              <LuTrophy size={12} aria-hidden="true" />
              Pontuação
            </>
          ) : (
            <>
              <LuClipboardList size={12} aria-hidden="true" />
              Coleta
            </>
          ))}
      </span>
    ) : null;

  // Sem imagem do projeto: bloco vermelho com o ícone de projeto, em vez de um cinza liso.
  const image = (
    <div className={styles.imageWrapper}>
      {evaluation.projectImageUrl ? (
        <img
          src={evaluation.projectImageUrl}
          alt=""
          loading="lazy"
          className={styles.image}
        />
      ) : (
        <div className={styles.fallback}>
          <TbStar className={styles.fallbackStar1} aria-hidden="true" />
          <TbStar className={styles.fallbackStar2} aria-hidden="true" />
          <span className={styles.fallbackIconWrap}>
            <LuFolder aria-hidden="true" />
          </span>
        </div>
      )}
    </div>
  );

  const projectRow = (
    <div className={styles.contextRow}>
      <LuFolder size={14} className={styles.contextIcon} aria-hidden="true" />
      <span
        className={clsx(styles.contextText, styles.projectText)}
        title={evaluation.projectName}
      >
        {evaluation.projectName}
      </span>
    </div>
  );

  const eventRow = evaluation.eventName ? (
    <div className={styles.contextRow}>
      <LuCalendar
        size={14}
        className={styles.contextIcon}
        style={{ color: eventTint.text }}
        aria-hidden="true"
      />
      <span
        className={clsx(styles.contextText, styles.eventText)}
        title={evaluation.eventName}
      >
        {evaluation.eventName}
      </span>
    </div>
  ) : null;

  const progress =
    total > 0 && !isScheduled ? (
      <div
        className={styles.progressRow}
        title={`${answered} de ${total} questões respondidas`}
      >
        <GenericProgressBar
          progress={progressPct}
          height={4}
          color={PROGRESS_COLOR}
          className={styles.progressBar}
          trackClassName={styles.progressTrack}
        />
        <span className={styles.progressLabel}>
          {answered}/{total}
        </span>
      </div>
    ) : null;

  // Concluída: nota (ou "sem nota"); agendada: quando abre; demais: prazo. A nota nasce do percentual, então o tom é independente da escala.
  const gradePill = (
    <span
      className={clsx(styles.pill, !hasGrade && styles.pillNeutral)}
      style={
        hasGrade
          ? {
              background: gradeColors.bg,
              color: gradeColors.text,
              borderColor: gradeColors.text + "40",
            }
          : undefined
      }
    >
      <TbStar size={13} aria-hidden="true" />
      {hasGrade
        ? `Nota ${formatFinalGrade(evaluation.finalGrade)}`
        : NO_GRADE_LABEL}
    </span>
  );

  const indicator = isCompleted ? (
    evaluation.startedLate ? (
      <>
        {gradePill}
        <span className={clsx(styles.pill, styles.pillNeutral)}>
          <LuClockAlert size={13} aria-hidden="true" />
          Enviada com atraso
        </span>
      </>
    ) : (
      gradePill
    )
  ) : status === "overdue" ? (
    <span className={clsx(styles.pill, styles.due_overdue)}>
      <LuClockAlert size={13} aria-hidden="true" />
      {dueInfo.tone === "none" ? "Atrasada" : `Atrasada · ${dueInfo.text}`}
    </span>
  ) : isScheduled ? (
    <span className={clsx(styles.pill, styles.due_scheduled)}>
      <LuCalendarClock size={13} aria-hidden="true" />
      {evaluation.scheduledAt
        ? `Abre em ${formatDateCustom(evaluation.scheduledAt, "dd/MM 'às' HH:mm")}`
        : "Aguardando abertura"}
    </span>
  ) : (
    <span className={clsx(styles.pill, styles[`due_${dueInfo.tone}`])}>
      <LuClock size={13} aria-hidden="true" />
      {dueInfo.text}
    </span>
  );

  const updatedAt = (
    <span className={styles.updatedAt}>
      {status === "in_progress" ? "Iniciado" : "Atualizado"}{" "}
      {formatRelativeTimeFromNow(evaluation.updatedAt)}
    </span>
  );

  const ctaButton = (
    <Button
      variant={cta.variant}
      scheme={cta.scheme}
      size="md"
      leftIcon={cta.icon}
      onClick={(e) => {
        e.stopPropagation();
        onClick?.(evaluation);
      }}
    >
      {cta.label}
    </Button>
  );

  const open = () => onClick?.(evaluation);
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      open();
    }
  };

  if (variant === "list") {
    return (
      <div
        className={styles.listCard}
        onClick={open}
        onKeyDown={handleKeyDown}
        role="button"
        tabIndex={0}
      >
        <div className={styles.listImage}>{image}</div>

        <div className={styles.listMain}>
          <div className={styles.listRowTop}>
            <h3 className={styles.listTitle} title={evaluation.title}>
              {evaluation.title}
            </h3>
            {formBadge}
          </div>

          <div className={styles.listContext}>
            {projectRow}
            {eventRow}
          </div>

          {progress}
        </div>

        <div className={styles.listSide}>
          {indicator}
          {updatedAt}
        </div>

        <div className={styles.listCta}>{ctaButton}</div>
        {renderActions(false)}
      </div>
    );
  }

  return (
    <div
      className={styles.card}
      onClick={open}
      onKeyDown={handleKeyDown}
      role="button"
      tabIndex={0}
    >
      <div className={styles.media}>
        {image}
        {formBadge && <div className={styles.mediaBadge}>{formBadge}</div>}
        <div className={styles.mediaActions}>{renderActions(true)}</div>
      </div>

      <h3 className={styles.title} title={evaluation.title}>
        {evaluation.title}
      </h3>

      {indicator}

      <div className={styles.body}>
        {projectRow}
        {eventRow}
        {progress}
        {isCompleted && updatedAt}
      </div>

      {ctaButton}
    </div>
  );
};

export default EvaluationCard;
