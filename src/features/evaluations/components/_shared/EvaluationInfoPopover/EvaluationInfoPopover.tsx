import React from "react";
import {
  LuX,
  LuCalendarDays,
  LuRadio,
  LuClock,
  LuUsers,
  LuBook,
} from "react-icons/lu";
import styles from "./EvaluationInfoPopover.module.scss";
import { EvaluationInfoPopoverProps } from "./types";
import BasePopover from "@/shared/components/overlay/popover/BasePopover";
import Button from "@/shared/components/controls/toggle/button/Button";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import ResourceStatusBadge from "@/shared/components/primitives/badge/ResourceStatusBadge";
import AvatarSlider from "@/shared/components/composition/avatar-slider/AvatarSlider";
import DisciplinePill from "./DisciplinePill";
import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import { buildCurrentEventLivePath } from "@/shared/constants/paths/app/event/currentEventLivePaths";
import {
  formatHourFromISOString,
  formatDateLongLabel,
} from "@/shared/utils/date/formatDate";
import { ResourceStatusTone } from "@/shared/constants/component/resource-status-tone.config";
import {
  ROLE_LABELS_SHORT,
  AppRoles,
} from "@/shared/types/auth/userRole.types";
import { BsFolderFill } from "react-icons/bs";

const MAX_VISIBLE_DISCIPLINES = 3;

const EvaluationInfoPopover: React.FC<EvaluationInfoPopoverProps> = ({
  bundle,
  isOpen,
  onClose,
  triggerRef,
}) => {
  const { navigateToEventLiveRoot, navigateToEventLiveProjectDetail } =
    useEventNavigation();
  const { navigateTo } = useNavigationHelper();

  const { event, project, occurrence, teamMembers, assignedEvaluators } =
    bundle;

  const completedCount = assignedEvaluators.filter(
    (e) => e.hasCompleted,
  ).length;
  const heroStatus: { label: string; tone: ResourceStatusTone } =
    assignedEvaluators.length === 0
      ? { label: "Sem avaliadores", tone: "neutral" }
      : completedCount === assignedEvaluators.length
        ? { label: "Avaliação concluída", tone: "success" }
        : completedCount === 0
          ? { label: "Aguardando avaliação", tone: "neutral" }
          : { label: "Em avaliação", tone: "warning" };

  const isSessionLive =
    !!occurrence &&
    Date.now() >= Date.parse(occurrence.startsAt) &&
    Date.now() <= Date.parse(occurrence.endsAt);

  const disciplines = project.compactDisciplines ?? [];
  const visibleDisciplines = disciplines.slice(0, MAX_VISIBLE_DISCIPLINES);
  const extraDisciplinesCount = disciplines.length - visibleDisciplines.length;

  const handleGoToEvent = () => {
    if (!event) return;
    navigateToEventLiveRoot(event.id);
    onClose();
  };

  const handleGoToProject = () => {
    if (!event) return;
    navigateToEventLiveProjectDetail(event.id, project.id);
    onClose();
  };

  const handleSessionClick = () => {
    if (!event) return;
    const path = buildCurrentEventLivePath("EVALUATIONS", event.id);
    navigateTo(`${path}?projectId=${encodeURIComponent(project.id)}`);
    onClose();
  };

  return (
    <BasePopover
      isOpen={isOpen}
      onClose={onClose}
      triggerRef={triggerRef}
      placement="bottom-start"
      maxWidth={420}
      className={styles.panel}
    >
      <div
        className={styles.hero}
        style={
          project.image?.url
            ? { backgroundImage: `url(${project.image.url})` }
            : undefined
        }
      >
        <div className={styles.heroOverlay} />
        <ResourceStatusBadge
          label={heroStatus.label}
          tone={heroStatus.tone}
          size="sm"
          className={styles.heroBadge}
        />
        <IconToggleButton
          icon={LuX}
          ariaLabel="Fechar"
          onClick={onClose}
          variant="filled"
          scheme="white"
          size="sm"
          radius="circle"
          className={styles.heroClose}
        />
        <div className={styles.heroTitleWrapper}>
          <BsFolderFill size={22}/>
          <h2 className={styles.heroTitle}> {project.name}</h2>
        </div>
      </div>

      <div className={styles.body}>
        {project.description && (
          <p className={styles.description}>{project.description}</p>
        )}

        {event && (
          <button
            type="button"
            className={`${styles.eventCard} ${!event.imageUrl ? styles.eventCardFallback : ""} ${
              isSessionLive ? styles.eventCardActive : ""
            }`}
            onClick={handleGoToEvent}
          >
            {event.imageUrl && (
              <>
                <div
                  className={styles.eventCardBg}
                  style={{ backgroundImage: `url(${event.imageUrl})` }}
                />
                <div className={styles.eventCardOverlay} />
              </>
            )}
            <div className={styles.eventCardContent}>
              {!event.imageUrl && (
                <LuCalendarDays
                  size={20}
                  className={styles.eventCardFallbackIcon}
                />
              )}
              <span className={styles.eventCardName}>{event.name}</span>
              <span className={styles.eventCardMeta}>
                <LuCalendarDays size={12} />
                {formatDateLongLabel(event.startsAt)} ·{" "}
                {formatHourFromISOString(event.startsAt)} -{" "}
                {formatHourFromISOString(event.endsAt)}
              </span>
            </div>
          </button>
        )}

        {occurrence && (
          <button
            type="button"
            className={styles.sessionBanner}
            onClick={handleSessionClick}
          >
            <div className={styles.sessionContent}>
              <div className={styles.sessionBannerTop}>
                <span className={styles.sessionBannerLabel}>
                  <LuRadio size={12} /> Sessão atual
                </span>
                {isSessionLive && (
                  <ResourceStatusBadge
                    label="Ao vivo"
                    tone="success"
                    size="sm"
                    className={styles.sessionBannerBadge}
                  />
                )}
              </div>
              <div className={styles.sessionBannerBottom}>
                <span className={styles.sessionBannerTitle}>
                  {occurrence.meta?.title ?? "Sessão"}
                </span>
                <span className={styles.sessionBannerTime}>
                  <LuClock size={12} />
                  {formatHourFromISOString(occurrence.startsAt)} -{" "}
                  {formatHourFromISOString(occurrence.endsAt)}
                </span>
              </div>
            </div>
          </button>
        )}

        {disciplines.length > 0 && (
          <div className={styles.section}>
            <span className={styles.sectionLabel}>
              <LuBook size={14} /> Disciplinas
            </span>
            <div className={styles.pillsRow}>
              {visibleDisciplines.map((discipline) => (
                <DisciplinePill key={discipline.id} discipline={discipline} />
              ))}
              {extraDisciplinesCount > 0 && (
                <span className={styles.disciplinePillExtra}>
                  +{extraDisciplinesCount}
                </span>
              )}
            </div>
          </div>
        )}

        {teamMembers.length > 0 && (
          <div className={styles.section}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionLabel}>
                <LuUsers size={14} /> Equipe do projeto
              </span>
              <span className={styles.sectionCount}>
                {teamMembers.length}{" "}
                {teamMembers.length === 1 ? "membro" : "membros"}
              </span>
            </div>
            <AvatarSlider
              items={teamMembers.map((member) => ({
                id: member.id,
                name: member.name,
                avatar: member.avatar,
                caption: member.isLeader ? "Líder" : "Integrante",
              }))}
              onSeeMore={handleGoToProject}
            />
          </div>
        )}

        {assignedEvaluators.length > 0 && (
          <div className={styles.section}>
            <span className={styles.sectionLabel}>
              <LuUsers size={14} /> Avaliadores atribuídos
            </span>
            <AvatarSlider
              items={assignedEvaluators.map((evaluator) => ({
                id: evaluator.userId,
                name: evaluator.name,
                avatar: evaluator.avatarUrl,
                caption:
                  ROLE_LABELS_SHORT[evaluator.role as AppRoles] ??
                  evaluator.role,
                status: evaluator.hasCompleted ? "done" : "pending",
              }))}
              onSeeMore={handleGoToProject}
            />
          </div>
        )}
      </div>

      <div className={styles.footer}>
        <Button
          scheme="neutral"
          variant="outline"
          className={styles.footerButton}
          onClick={handleGoToEvent}
          disabled={!event}
        >
          Ver evento
        </Button>
        <Button
          scheme="neutral"
          variant="filled"
          className={styles.footerButton}
          onClick={handleGoToProject}
          disabled={!event}
        >
          Ver projeto
        </Button>
      </div>
    </BasePopover>
  );
};

export default EvaluationInfoPopover;
