import React from "react";
import clsx from "clsx";
import styles from "./EvaluationCard.module.scss";
import action from "@/features/events/components/_cards/styles/EventCardAction.module.scss";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import Button from "@/shared/components/controls/toggle/button/Button/Button";
import {
  LuTrophy,
  LuClipboardList,
  LuCalendar,
  LuCalendarClock,
  LuClock,
  LuClockAlert,
  LuExternalLink,
  LuFileChartColumn,
  LuPlay,
  LuPencil,
  LuCirclePlay,
  LuCircleCheck,
  LuTriangleAlert,
  LuUserX,
  LuLock,
  LuCheck,
  LuEllipsisVertical,
  LuStar,
} from "react-icons/lu";
import type { IconType } from "react-icons";
import { formatDateCustom, formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { getThemeColor } from "@/features/form-builder/constants/form.theme.map.colors";
import type { BaseEvaluationItem } from "@/features/evaluations/types/evaluation.item.types";
import { getEvaluationDueInfo } from "../../../helpers/evaluationDue.helpers";
import { useUser } from "@/app/contexts/global/user/UserContext";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import { FaUser } from "react-icons/fa";
import { getStartDayAndMonth } from "@/features/events/helpers/eventData.helpers";
import { getGradeTone, type GradeTone } from "../../../constants/evaluationGradeTone.config";
import { NO_GRADE_LABEL, formatFinalGrade, hasFinalGrade } from "@/shared/utils/points/formatFinalGrade";

type ActionValue = "open" | "export_one";
type PillTone = "green" | "blue" | "amber" | "red" | "indigo" | "neutral";

export interface EvaluationCardProps {
  evaluation: BaseEvaluationItem;
  variant?: "grid" | "list";
  onClick?: (evaluation: BaseEvaluationItem) => void;
  onExportOne?: (evaluation: BaseEvaluationItem) => void;
}

// "Hoje 00:08" / "Ontem 15:59" entram no meio da frase do rodapé.
const inSentence = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

const RING_SIZE = 48;
const RING_STROKE = 5;
// Traço do anel um tom acima do texto da pill de nota — no anel fino o tom claro perde contraste.
const RING_GRADE_COLOR: Record<GradeTone, string> = {
  high: "#15803d",
  medium: "#b45309",
  low: "#b91c1c",
  none: "#64748b",
};
const RING_RADIUS = (RING_SIZE - RING_STROKE) / 2;
const RING_CIRCUMFERENCE = 2 * Math.PI * RING_RADIUS;

const EvaluationCard: React.FC<EvaluationCardProps> = ({
  evaluation,
  variant = "grid",
  onClick,
  onExportOne,
}) => {
  const status = evaluation.status ?? "not_evaluated";
  const isCompleted = status === "completed";
  const isScheduled = status === "scheduled";
  const isActionable = status === "available" || status === "overdue" || status === "in_progress";
  const dueInfo = getEvaluationDueInfo(evaluation);
  const dueToday = isActionable && status !== "overdue" && dueInfo.tone === "today";
  const { user } = useUser();
  const hasImage = !!evaluation.projectImageUrl;

  const total = evaluation.questionsTotal ?? 0;
  const answered = isCompleted ? total : Math.min(evaluation.answeredCount ?? 0, total);
  const hasGrade = isCompleted && hasFinalGrade(evaluation.finalGrade);
  const gradeTone = getGradeTone(evaluation.finalGrade, status, evaluation.finalPercentage);

  // Status da pill: o prazo do dia "sobe" sobre disponível/em andamento — é o que pede atenção agora.
  const pill: { label: string; icon: IconType; tone: PillTone } =
    status === "overdue"
      ? { label: "Atrasada", icon: LuClockAlert, tone: "red" }
      : dueToday
        ? { label: "Vence hoje", icon: LuClock, tone: "amber" }
        : status === "in_progress"
          ? { label: "Em andamento", icon: LuPencil, tone: "blue" }
          : status === "available"
            ? { label: "Disponível", icon: LuCirclePlay, tone: "green" }
            : isScheduled
              ? { label: "Agendada", icon: LuCalendarClock, tone: "indigo" }
              : isCompleted
                ? { label: "Concluída", icon: LuCircleCheck, tone: "green" }
                : status === "no_show"
                  ? { label: "Não compareceu", icon: LuUserX, tone: "neutral" }
                  : { label: "Não avaliada", icon: LuTriangleAlert, tone: "neutral" };

  // Bloco de data: a abertura quando agendada; nos demais, o prazo (fim do evento).
  const tileDate = getStartDayAndMonth(isScheduled ? evaluation.scheduledAt : evaluation.eventEndDate);
  const tileTone = status === "overdue" || dueInfo.tone === "overdue" ? "red" : dueToday ? "amber" : undefined;

  const meta = isCompleted
    ? `Enviada${evaluation.startedLate ? " com atraso" : ""} ${inSentence(formatRelativeTimeFromNow(evaluation.updatedAt))}`
    : isScheduled
      ? evaluation.scheduledAt
        ? `Abre em ${formatDateCustom(evaluation.scheduledAt, "dd/MM 'às' HH:mm")}`
        : "Aguardando abertura"
      : status === "in_progress"
        ? `Iniciada ${inSentence(formatRelativeTimeFromNow(evaluation.startedAt ?? evaluation.updatedAt))}`
        : status === "overdue"
          ? "Sessão encerrada"
          : status === "available"
            ? dueInfo.tone === "none"
              ? "Disponível para iniciar"
              : dueInfo.text
            : status === "no_show"
              ? "Grupo não compareceu"
              : "Avaliação não realizada";

  const open = () => onClick?.(evaluation);
  const stop = (e: React.SyntheticEvent) => e.stopPropagation();
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      open();
    }
  };

  const handleSelect = (value: ActionValue) => {
    if (value === "open") open();
    if (value === "export_one") onExportOne?.(evaluation);
  };

  const menuActions = [
    { label: "Ver detalhes", value: "open" as const, icon: LuExternalLink },
    ...(onExportOne
      ? [{ label: "Exportar esta avaliação", value: "export_one" as const, icon: LuFileChartColumn }]
      : []),
  ];

  // Grid: mesmo botão dos cards de Form/Projeto (white filled). Sem foto, no hover do card vira vidro escuro
  // sobre o vermelho do fallback; com foto fica white filled sempre.
  const mediaActions = (
    <div onClick={stop}>
      <ActionDropdown<ActionValue>
        iconOnly
        buttonVariant="filled"
        buttonScheme="white"
        buttonSize="sm"
        iconSize={18}
        showChevron={false}
        toggleDropdownClassName={hasImage ? undefined : styles.fallbackToggle}
        dropdownMaxWidth={240}
        onSelect={handleSelect}
        actions={menuActions}
        ariaLabel="Mais ações"
      />
    </div>
  );

  // Lista: casca cinza clara de MyEventListCard.
  const listActions = (
    <div className={action.action} onClick={stop}>
      <span>
        <ActionDropdown<ActionValue>
          icon={LuEllipsisVertical}
          iconSize={20}
          ariaLabel="Mais ações"
          buttonVariant="ghost"
          buttonScheme="neutral"
          radius="circle"
          showChevron={false}
          dropdownMaxWidth={240}
          onSelect={handleSelect}
          actions={menuActions}
        />
      </span>
    </div>
  );

  const statusPill = (
    <span className={clsx(styles.pill, styles[`tone_${pill.tone}`])}>
      <pill.icon size={13} aria-hidden="true" />
      {pill.label}
    </span>
  );

  // Anel: progresso das questões; concluída vira selo da nota; agendada mostra cadeado.
  const ring = (() => {
    if (isScheduled) {
      return (
        <span className={styles.ring} title="Ainda não aberta">
          <LuLock size={18} aria-hidden="true" />
        </span>
      );
    }
    if (!isCompleted && total === 0) return null;
    const ratio = isCompleted ? 1 : answered / total;
    // Coleta (sem pontuação) concluída é sucesso, não "sem nota": anel cheio verde com check.
    const isCollection = isCompleted && !hasGrade && evaluation.hasScoring === false;
    const color = isCompleted ? RING_GRADE_COLOR[hasGrade ? gradeTone : isCollection ? "high" : "none"] : "#1e3a8a";
    const title = isCompleted
      ? hasGrade
        ? `Nota ${formatFinalGrade(evaluation.finalGrade)}`
        : isCollection
          ? "Respostas enviadas"
          : NO_GRADE_LABEL
      : `${answered} de ${total} questões respondidas`;
    return (
      <span className={clsx(styles.ring, isCompleted && styles.ringGrade)} title={title} style={{ color }}>
        <svg className={styles.ringSvg} width={RING_SIZE} height={RING_SIZE} viewBox={`0 0 ${RING_SIZE} ${RING_SIZE}`} aria-hidden="true">
          <circle className={styles.ringTrack} cx={RING_SIZE / 2} cy={RING_SIZE / 2} r={RING_RADIUS} strokeWidth={RING_STROKE} />
          <circle
            cx={RING_SIZE / 2}
            cy={RING_SIZE / 2}
            r={RING_RADIUS}
            fill="none"
            stroke="currentColor"
            strokeWidth={RING_STROKE}
            strokeLinecap="round"
            strokeDasharray={RING_CIRCUMFERENCE}
            strokeDashoffset={RING_CIRCUMFERENCE * (1 - ratio)}
            transform={`rotate(-90 ${RING_SIZE / 2} ${RING_SIZE / 2})`}
          />
        </svg>
        <span className={styles.ringLabel}>
          {isCompleted ? (
            hasGrade ? (
              formatFinalGrade(evaluation.finalGrade)
            ) : (
              <LuCheck size={22} strokeWidth={3} aria-hidden="true" />
            )
          ) : (
            `${answered}/${total}`
          )}
        </span>
      </span>
    );
  })();

  const cta = isActionable ? (
    <Button
      variant="filled"
      size="sm"
      leftIcon={status === "in_progress" ? LuPencil : LuPlay}
      onClick={(e) => {
        stop(e);
        open();
      }}
    >
      {status === "in_progress" ? "Continuar" : "Iniciar"}
    </Button>
  ) : null;

  const image = hasImage ? (
    <img src={evaluation.projectImageUrl!} alt="" loading="lazy" className={styles.image} />
  ) : (
    <div className={styles.fallback} aria-hidden="true">
      <span className={styles.fallbackStars}>
        <LuStar className={styles.starSide} />
        <LuStar className={styles.starCenter} />
        <LuStar className={styles.starSide} />
      </span>
    </div>
  );

  const eyebrow = evaluation.eventName ? (
    <span className={styles.eyebrow} title={evaluation.eventName}>
      <LuCalendar size={13} aria-hidden="true" />
      <span className={styles.eyebrowText}>{evaluation.eventName}</span>
    </span>
  ) : null;

  const formRow = (
    <div className={styles.formRow}>
      <span
        className={styles.formIconWrap}
        style={evaluation.formThemeColor ? { background: getThemeColor(evaluation.formThemeColor) } : undefined}
        aria-hidden="true"
      >
        <LuClipboardList size={13} />
      </span>
      <span className={styles.formTitle} title={evaluation.title}>
        {evaluation.title}
      </span>
      {evaluation.hasScoring !== undefined && (
        <span
          className={styles.formChip}
          title={`Formulário ${evaluation.hasScoring ? "com pontuação" : "apenas para coleta de respostas"}`}
        >
          {evaluation.hasScoring ? <LuTrophy size={12} aria-hidden="true" /> : <LuClipboardList size={12} aria-hidden="true" />}
          {evaluation.hasScoring ? "Pontuação" : "Coleta"}
        </span>
      )}
    </div>
  );

  const isMe = !!user?.id && user.id === evaluation.evaluator.id;
  const evaluatorRow = (
    <div className={styles.evaluatorRow} title={`Avaliador: ${evaluation.evaluator.name}`}>
      <AvatarWrap
        src={evaluation.evaluator.avatarUrl}
        alt={evaluation.evaluator.name}
        icon={FaUser}
        shape="circle"
        scheme="white"
        variant="filled"
        size={24}
        fallbackIconSize={11}
      />
      <span className={styles.evaluatorName}>{evaluation.evaluator.name}</span>
      {isMe && <span className={styles.evaluatorMe}>(Você)</span>}
    </div>
  );

  const shellProps = {
    onClick: open,
    onKeyDown: handleKeyDown,
    role: "button" as const,
    tabIndex: 0,
    "aria-label": `Abrir avaliação de ${evaluation.projectName}`,
  };

  if (variant === "list") {
    return (
      <div className={clsx(styles.listCard, isScheduled && styles.scheduled)} {...shellProps}>
        <div className={styles.listThumb}>
          <div className={styles.imageWrapper}>{image}</div>
        </div>

        <div className={styles.listMain}>
          {eyebrow}
          <h3 className={styles.listTitle} title={evaluation.projectName}>
            {evaluation.projectName}
          </h3>
        </div>

        <div className={clsx(styles.listCol, styles.listForm)}>
          {formRow}
          {evaluatorRow}
        </div>

        <div className={clsx(styles.listCol, styles.listStatus)}>
          {statusPill}
          <span className={styles.meta}>{meta}</span>
        </div>

        <div className={styles.listRing}>{ring}</div>
        <div className={styles.listCta}>{cta}</div>
        {listActions}
      </div>
    );
  }

  return (
    <div className={clsx(styles.card, isScheduled && styles.scheduled)} {...shellProps}>
      <div className={styles.media}>
        <div className={styles.imageWrapper}>{image}</div>

        <div className={styles.mediaStatus}>{statusPill}</div>
        <div className={styles.mediaActions}>{mediaActions}</div>

        {tileDate && (
          <div className={clsx(styles.dateTile, tileTone && styles[`dateTile_${tileTone}`])} aria-hidden="true">
            <span className={styles.dateDay}>{tileDate.day}</span>
            <span className={styles.dateMonth}>{tileDate.month}</span>
            {isScheduled && <span className={styles.dateCaption}>abre</span>}
          </div>
        )}

        {ring && <div className={styles.mediaRing}>{ring}</div>}
      </div>

      <div className={styles.body}>
        {eyebrow}
        <h3 className={styles.title} title={evaluation.projectName}>
          {evaluation.projectName}
        </h3>
        {formRow}
        {evaluatorRow}
      </div>

      <div className={styles.footer}>
        <span className={styles.meta} title={meta}>
          <LuClock size={14} aria-hidden="true" />
          <span className={styles.metaText}>{meta}</span>
        </span>
        {cta}
      </div>
    </div>
  );
};

export default EvaluationCard;
