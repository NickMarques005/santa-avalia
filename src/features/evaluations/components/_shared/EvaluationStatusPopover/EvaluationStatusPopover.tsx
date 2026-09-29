import React from "react";
import {
  LuX,
  LuRepeat,
  LuClock,
  LuMapPin,
  LuVideo,
  LuClipboardList,
} from "react-icons/lu";
import styles from "./EvaluationStatusPopover.module.scss";
import { EvaluationStatusPopoverProps } from "./types";
import BasePopover from "@/shared/components/overlay/popover/BasePopover";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import ResourceStatusBadge from "@/shared/components/primitives/badge/ResourceStatusBadge";
import { EVALUATION_RESOURCE_STATUS } from "@/features/evaluations/constants/evaluationResourceStatus.config";
import EvaluationStatusPopoverTimerSection from "./EvaluationStatusPopoverTimerSection";
import {
  formatHourFromISOString,
  formatDateLongLabel,
} from "@/shared/utils/date/formatDate";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";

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
  const { evaluation, occurrence, event } = bundle;
  const statusEntry = EVALUATION_RESOURCE_STATUS[status];

  const windowStart = occurrence?.startsAt ?? event?.startsAt ?? null;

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
            <ResourceStatusBadge
              label={statusEntry.label}
              tone={statusEntry.tone}
              size={isTabletDown ? "sm" : "md"}
            />
            <span className={styles.headerRound}>
              Rodada {evaluation.round}
            </span>
          </div>
        </div>
      </div>

      <div className={styles.body}>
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

        {showTimer && (
          <EvaluationStatusPopoverTimerSection
            windowStart={windowStart}
            isOpen={isOpen}
          />
        )}
      </div>
    </BasePopover>
  );
};

export default EvaluationStatusPopover;
