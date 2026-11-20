import React from "react";
import {
  LuX,
  LuRepeat,
  LuClock,
  LuMapPin,
  LuVideo,
  LuClipboardList,
  LuArrowRight,
} from "react-icons/lu";
import { FaRegUser } from "react-icons/fa";
import styles from "./EvaluationStatusPopover.module.scss";
import { EvaluationStatusPopoverProps } from "./types";
import BasePopover from "@/shared/components/overlay/popover/BasePopover";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import ResourceStatusBadge from "@/shared/components/primitives/badge/ResourceStatusBadge";
import RoleBadge from "@/shared/components/primitives/badge/RoleBadge";
import ProfileAvatar from "@/shared/components/primitives/avatar/ProfileAvatar";
import { getThemeColor } from "@/features/form-builder/constants/form.theme.map.colors";
import { EVALUATION_RESOURCE_STATUS } from "@/features/evaluations/constants/evaluationResourceStatus.config";
import EvaluationStatusPopoverTimerSection from "./EvaluationStatusPopoverTimerSection";
import {
  formatHourFromISOString,
  formatDateLongLabel,
} from "@/shared/utils/date/formatDate";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { buildEventEvaluationsPath } from "@/features/evaluations/helpers/eventEvaluationsPath.helper";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import { presentationPath } from "@/features/presentations/constants/presentationPaths";
import { getPresentationStatusDisplay } from "@/features/presentations/helpers/presentationStatusDisplay";
import { FaPersonChalkboard } from "react-icons/fa6";

const FINAL_STATUSES: EvaluationStatusPopoverProps["status"][] = [
  "completed",
  "not_evaluated",
  "no_show",
];

const EvaluationStatusPopover: React.FC<EvaluationStatusPopoverProps> = ({
  status,
  pageTitle,
  bundle,
  isOpen,
  onClose,
  triggerRef,
  showTimer = false,
}) => {
  const { isTabletDown } = useResponsive();
  const { evaluation, occurrence, event, presentation } = bundle;
  const presentationStatus = presentation
    ? getPresentationStatusDisplay(presentation)
    : null;
  const statusEntry = EVALUATION_RESOURCE_STATUS[status];
  const badgeSize = isTabletDown ? "sm" : "md";
  const evaluator = bundle.assignedEvaluators.find(
    (item) => item.userId === evaluation.evaluatorId,
  );

  const windowStart = occurrence?.startsAt ?? event?.startsAt ?? null;
  // Respondida/encerrada: não há mais janela pra cronometrar.
  const isFinalStatus = FINAL_STATUSES.includes(status);

  return (
    <BasePopover
      isOpen={isOpen}
      onClose={onClose}
      triggerRef={triggerRef}
      placement="bottom-start"
      maxWidth={380}
      className={styles.panel}
    >
      <div className={styles.header}>
        <div className={styles.headerTop}>
          <span className={styles.iconWrap} aria-hidden="true">
            <LuClipboardList className={styles.iconWrapIcon} />
          </span>
          <IconToggleButton
            icon={LuX}
            ariaLabel="Fechar"
            onClick={onClose}
            variant="ghost"
            scheme="neutral"
            size="xs"
            radius="circle"
          />
        </div>
        <div className={styles.headerContent}>
          <h3 className={styles.headerTitle}>{pageTitle}</h3>
          <div className={styles.headerTitleInfo}>
            <div className={styles.headerBadges}>
              <ResourceStatusBadge
                label={statusEntry.label}
                tone={statusEntry.tone}
                size={badgeSize}
              />
              {bundle.viewer.isEvaluator && (
                <ResourceStatusBadge
                  label="Minha avaliação"
                  tone="info"
                  size={badgeSize}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      <div className={styles.body}>
        {evaluator && (
          <section className={styles.section}>
            <span className={styles.sectionLabel}>
              <FaRegUser size={13} /> Avaliador
            </span>
            <div className={styles.evaluatorCard}>
              <ProfileAvatar
                avatarImage={evaluator.avatarUrl}
                size={40}
                backgroundColor={getThemeColor(
                  bundle.form.theme?.color ?? "blue",
                )}
              />
              <div className={styles.evaluatorInfo}>
                <span className={styles.evaluatorName} title={evaluator.name}>
                  {evaluator.name}
                </span>
                <RoleBadge
                  role={evaluator.role}
                  isOrganizer={evaluator.role === "organizador"}
                  variant="small"
                />
              </div>
            </div>
          </section>
        )}

        {/* Apresentação não tem rotina/sessões: mostra a própria apresentação. */}
        {presentation && presentationStatus ? (
          <section className={styles.section}>
            <span className={styles.sectionLabel}>
              <FaPersonChalkboard size={13} /> Apresentação
            </span>
            <div className={styles.routineCard}>
              <span className={styles.routineTitle}>{presentation.name}</span>
              <EventResourceStatusBadge
                label={presentationStatus.label}
                icon={presentationStatus.icon}
                variant={presentationStatus.variant}
              />
            </div>
          </section>
        ) : (
          <section className={styles.section}>
            <span className={styles.sectionLabel}>
              <LuRepeat size={13} /> Rotina
            </span>

            {occurrence ? (
              <div className={styles.routineCard}>
                <span className={styles.routineTitle}>
                  {occurrence.meta?.title ?? "Sessão de avaliação"}
                </span>
                <span className={styles.routineMeta}>
                  <LuClock size={12} />
                  {formatDateLongLabel(occurrence.startsAt)} ·{" "}
                  {formatHourFromISOString(occurrence.startsAt)} –{" "}
                  {formatHourFromISOString(occurrence.endsAt)}
                </span>
                {occurrence.meta?.location && (
                  <span className={styles.routineMeta}>
                    <LuMapPin size={12} />
                    {occurrence.meta.location}
                  </span>
                )}
                {occurrence.meta?.isVirtual && (
                  <span className={styles.routineTag}>
                    <LuVideo size={12} /> Sessão remota
                  </span>
                )}
              </div>
            ) : event ? (
              <div className={styles.routineCard}>
                <span className={styles.routineTitle}>Janela do evento</span>
                <span className={styles.routineMeta}>
                  <LuClock size={12} />
                  {formatDateLongLabel(event.startsAt)} ·{" "}
                  {formatHourFromISOString(event.startsAt)} –{" "}
                  {formatHourFromISOString(event.effectiveEndAt)}
                </span>
              </div>
            ) : (
              <span className={styles.emptyText}>
                Nenhuma sessão vinculada a esta avaliação.
              </span>
            )}
          </section>
        )}

        {showTimer && !isFinalStatus && (
          <EvaluationStatusPopoverTimerSection
            windowStart={windowStart}
            isOpen={isOpen}
          />
        )}
      </div>

      {/* Fora do .body: o link fica fixo embaixo, sem rolar junto com o conteúdo. */}
      {presentation && (
        <div className={styles.footer}>
          <ButtonLink
            to={presentationPath(presentation.id)}
            variant="outline"
            scheme="neutral"
            size="sm"
            leftIcon={FaPersonChalkboard}
            rightIcon={LuArrowRight}
          >
            Ver apresentação
          </ButtonLink>
        </div>
      )}
      {event && (
        <div className={styles.footer}>
          <ButtonLink
            to={buildEventEvaluationsPath(event, bundle.viewer.isEvaluator)}
            variant="outline"
            scheme="neutral"
            size="sm"
            leftIcon={LuClipboardList}
            rightIcon={LuArrowRight}
          >
            {bundle.viewer.isEvaluator
              ? "Minhas avaliações do evento"
              : "Avaliações do evento"}
          </ButtonLink>
        </div>
      )}
    </BasePopover>
  );
};

export default EvaluationStatusPopover;
