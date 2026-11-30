import React, { useRef, useState } from "react";
import { LuChevronLeft, LuChevronRight, LuCircleHelp } from "react-icons/lu";
import HelpDrawer from "@/features/documentation/components/HelpDrawer";
import styles from "./EvaluationPageHeader.module.scss";
import { EvaluationPageHeaderProps } from "./types";
import EvaluationDeadlineBadge from "./EvaluationDeadlineBadge";
import EvaluationTimersSwitcher from "./EvaluationTimersSwitcher";
import { eventStopwatchMinutes } from "@/features/evaluations/helpers/evaluationStopwatch.helpers";
import PresentationEvaluationTimer from "@/features/presentations/components/PresentationTimer/PresentationEvaluationTimer";
import EvaluationFormIllustration from "./EvaluationFormIllustration";
import EvaluationStatusIconBadge from "./EvaluationStatusIconBadge";
import EvaluationManageMenu from "./EvaluationManageMenu";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import { EvaluationInfoPopover } from "@/features/evaluations/components/_shared/EvaluationInfoPopover";
import { EvaluationStatusPopover } from "@/features/evaluations/components/_shared/EvaluationStatusPopover";
import { formatHourFromISOString } from "@/shared/utils/date/formatDate";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { BsFolder2Open } from "react-icons/bs";

const EvaluationPageHeader: React.FC<EvaluationPageHeaderProps> = ({
  breadcrumbLabel,
  pageTitle,
  status,
  onBack,
  bundle,
  showTimer = false,
}) => {
  const { isMobileLargeDown } = useResponsive();
  const { project, event, presentation, occurrence, assignedEvaluators } = bundle;

  const triggerRef = useRef<HTMLButtonElement>(null);
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  const statusTriggerRef = useRef<HTMLButtonElement>(null);
  const [isStatusPopoverOpen, setIsStatusPopoverOpen] = useState(false);

  const evaluatorsCount = assignedEvaluators.length;
  const stripMeta = [
    event?.name ?? presentation?.name,
    evaluatorsCount > 0
      ? `${evaluatorsCount} avaliador${evaluatorsCount > 1 ? "es" : ""}`
      : null,
  ]
    .filter(Boolean)
    .join(" · ");

  const subtitle = [
    occurrence
      ? `${formatHourFromISOString(occurrence.startsAt)} – ${formatHourFromISOString(occurrence.endsAt)}`
      : null,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <header className={styles.header}>
      <HelpDrawer open={isHelpOpen} onClose={() => setIsHelpOpen(false)} slug="avaliacoes/como-avaliar" />
      <div className={styles.top}>
        <div className={styles.titleRow}>
          <div className={styles.titleLeft}>
            <IconToggleButton
              icon={LuChevronLeft}
              iconSize={22}
              ariaLabel={`Voltar para ${breadcrumbLabel}`}
              title={`Voltar para ${breadcrumbLabel}`}
              onClick={onBack}
              variant="glass"
              radius="circle"
            />

            <button
              ref={statusTriggerRef}
              type="button"
              className={styles.titleInfoTrigger}
              onClick={() => setIsStatusPopoverOpen(true)}
              aria-haspopup="dialog"
              aria-expanded={isStatusPopoverOpen}
            >
              <span className={styles.illustrationWrap}>
                <EvaluationFormIllustration />
                <EvaluationStatusIconBadge status={status} />
              </span>

              <div className={styles.titleTextBlock}>
                <h1 className={styles.title}>{pageTitle}</h1>
                {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
              </div>
            </button>
          </div>

          <div className={styles.titleRight}>
            {/* Mobile: a Ajuda vai para dentro do menu de 3 pontos (EvaluationManageMenu compacto). */}
            {!isMobileLargeDown && (
              <IconToggleButton
                icon={LuCircleHelp}
                iconSize={20}
                ariaLabel="Ajuda sobre como avaliar"
                title="Ajuda"
                onClick={() => setIsHelpOpen(true)}
                variant="glass"
                radius="circle"
              />
            )}
            <EvaluationManageMenu bundle={bundle} compact={isMobileLargeDown} onHelp={() => setIsHelpOpen(true)} />
            {/* Apresentação: cronômetro desta avaliação; evento: prazo da sessão — mesclado com o cronômetro quando o
                "Tempo por avaliação" está ligado. */}
            {showTimer &&
              (bundle.presentation ? (
                <PresentationEvaluationTimer bundle={bundle} compact={isMobileLargeDown} />
              ) : eventStopwatchMinutes(bundle) ? (
                <EvaluationTimersSwitcher bundle={bundle} compact={isMobileLargeDown} />
              ) : (
                <EvaluationDeadlineBadge compact={isMobileLargeDown} />
              ))}
          </div>
        </div>
      </div>

      <button
        ref={triggerRef}
        type="button"
        className={styles.projectStrip}
        onClick={() => setIsPopoverOpen(true)}
        aria-haspopup="dialog"
        aria-expanded={isPopoverOpen}
      >
        <AvatarWrap
          src={project.image?.url}
          alt={project.name}
          icon={BsFolder2Open}
          shape="rounded"
          size={30}
          scheme="neutral"
          variant="glass"
        />

        <div className={styles.projectStripInfo}>
          <span className={styles.projectStripName}>{project.name}</span>
          {stripMeta && (
            <span className={styles.projectStripMeta}>{stripMeta}</span>
          )}
        </div>

        {evaluatorsCount > 0 && (
          <span className={styles.projectStripAvatars}>
            <AvatarGroup
              members={assignedEvaluators.map((evaluator) => ({
                id: evaluator.userId,
                name: evaluator.name,
                avatar: evaluator.avatarUrl,
              }))}
              scheme="light"
              size={22}
              maxVisible={4}
              hasLabel={false}
            />
          </span>
        )}

        <LuChevronRight size={16} className={styles.projectStripChevron} />
      </button>

      <EvaluationInfoPopover
        bundle={bundle}
        isOpen={isPopoverOpen}
        onClose={() => setIsPopoverOpen(false)}
        triggerRef={triggerRef}
      />

      <EvaluationStatusPopover
        status={status}
        pageTitle={pageTitle}
        bundle={bundle}
        isOpen={isStatusPopoverOpen}
        onClose={() => setIsStatusPopoverOpen(false)}
        triggerRef={statusTriggerRef}
        showTimer={showTimer && !bundle.presentation}
      />
    </header>
  );
};

export default EvaluationPageHeader;
