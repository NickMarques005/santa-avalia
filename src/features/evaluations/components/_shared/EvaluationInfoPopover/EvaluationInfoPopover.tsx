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
import images from "@/shared/utils/ui/images/images";
import { EvaluationInfoPopoverProps } from "./types";
import BasePopover from "@/shared/components/overlay/popover/BasePopover";
import Button from "@/shared/components/controls/toggle/button/Button";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import ResourceStatusBadge from "@/shared/components/primitives/badge/ResourceStatusBadge";
import AvatarSlider from "@/shared/components/composition/avatar-slider/AvatarSlider";
import { AVATAR_BADGE_PRESETS } from "@/shared/components/primitives/avatar/AvatarCornerBadge";
import DisciplinePill from "./DisciplinePill";
import useEventNavigation from "@/shared/hooks/navigation/nav-types/useEventNavigation";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import { buildCurrentEventLivePath } from "@/shared/constants/paths/app/event/currentEventLivePaths";
import {
  formatHourFromISOString,
  formatDateLongLabel,
} from "@/shared/utils/date/formatDate";
import { ResourceStatusTone } from "@/shared/constants/component/resource-status-tone.config";
import { isEventFinished } from "@/features/events/types/event.structure.types";
import {
  ROLE_LABELS_SHORT,
  AppRoles,
} from "@/shared/types/auth/userRole.types";
import { BsFolderFill } from "react-icons/bs";
import { getThemeColor } from "@/features/form-builder/constants/form.theme.map.colors";
import { presentationPath } from "@/features/presentations/constants/presentationPaths";
import { getPresentationStatusDisplay } from "@/features/presentations/helpers/presentationStatusDisplay";
import { FaPersonChalkboard } from "react-icons/fa6";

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

  const { event, presentation, project, occurrence, teamMembers, assignedEvaluators } =
    bundle;
  const presentationStatus = presentation ? getPresentationStatusDisplay(presentation) : null;

  const themeColorHex = getThemeColor(bundle.form.theme?.color ?? "blue");
  const completedCount = assignedEvaluators.filter(
    (e) => e.hasCompleted,
  ).length;
  const pendingCount = assignedEvaluators.length - completedCount;
  const canStillEvaluate =
    !isEventFinished(event?.status) &&
    presentation?.status !== "finished" &&
    bundle.evaluation.status !== "not_evaluated" &&
    bundle.evaluation.status !== "no_show";
  const heroStatus: { label: string; tone: ResourceStatusTone } =
    assignedEvaluators.length === 0
      ? { label: "Sem avaliadores", tone: "warning" }
      : pendingCount === 0
        ? { label: "Avaliação concluída", tone: "success" }
        : completedCount > 0
          ? { label: "Incompleta", tone: "warning" }
          : canStillEvaluate
            ? { label: "Aguardando avaliação", tone: "warning" }
            : { label: "Ninguém avaliou", tone: "danger" };
  const pendingLabel =
    completedCount > 0 && pendingCount > 0
      ? pendingCount === 1
        ? "Falta 1 avaliação"
        : `Faltam ${pendingCount} avaliações`
      : null;

  const isSessionLive =
    !!occurrence &&
    Date.now() >= Date.parse(occurrence.startsAt) &&
    Date.now() <= Date.parse(occurrence.endsAt);

  const disciplines = project.compactDisciplines ?? [];
  const visibleDisciplines = disciplines.slice(0, MAX_VISIBLE_DISCIPLINES);
  const extraDisciplinesCount = disciplines.length - visibleDisciplines.length;

  // Apresentação não tem página de projeto: os projetos ficam na aba Recursos dela.
  const handleGoToEvent = () => {
    if (event) navigateToEventLiveRoot(event.id);
    else if (presentation) navigateTo(presentationPath(presentation.id));
    else return;
    onClose();
  };

  const handleGoToProject = () => {
    if (event) navigateToEventLiveProjectDetail(event.id, project.id);
    else if (presentation) navigateTo(presentationPath(presentation.id, "recursos"));
    else return;
    onClose();
  };

  const handleSessionClick = () => {
    if (!event || !occurrence) return;
    const path = buildCurrentEventLivePath("EVALUATIONS", event.id);
    navigateTo(`${path}?sessionId=${encodeURIComponent(occurrence.id)}`);
    onClose();
  };

  return (
    <BasePopover
      isOpen={isOpen}
      onClose={onClose}
      triggerRef={triggerRef}
      placement="bottom-start"
      maxWidth={460}
      className={styles.panel}
    >
      <header
        className={styles.header}
        style={{ "--popover-accent": themeColorHex } as React.CSSProperties}
      >
        <div className={styles.headerTop}>
          <div className={styles.headerStatus}>
            <ResourceStatusBadge
              label={heroStatus.label}
              tone={heroStatus.tone}
              size="sm"
            />
            {pendingLabel && (
              <span className={styles.headerPending}>{pendingLabel}</span>
            )}
          </div>
          <IconToggleButton
            icon={LuX}
            ariaLabel="Fechar"
            onClick={onClose}
            variant="ghost"
            scheme="neutral"
            size="sm"
            radius="circle"
          />
        </div>
        <div className={styles.headerMain}>
          <div
            className={styles.headerTile}
            style={
              project.image?.url
                ? { backgroundImage: `url(${project.image.url})` }
                : undefined
            }
          >
            {!project.image?.url && <BsFolderFill size={22} />}
          </div>
          <h2 className={styles.headerTitle} title={project.name}>
            {project.name}
          </h2>
        </div>
      </header>

      <div className={styles.body}>
        {project.description && (
          <p className={styles.description}>{project.description}</p>
        )}

        {event && (
          <button
            type="button"
            className={`${styles.eventCard} ${
              isSessionLive ? styles.eventCardActive : ""
            }`}
            style={
              { "--event-card-tint": themeColorHex } as React.CSSProperties
            }
            onClick={handleGoToEvent}
          >
            <div
              className={`${styles.eventCardBg} ${!event.imageUrl ? styles.eventCardBgFallback : ""}`}
              style={{
                backgroundImage: `url(${event.imageUrl ?? images.event_images.illustrations.live_event_popover_abstract_background_fallback_mid_banner})`,
              }}
            />
            <div className={styles.eventCardOverlay} />
            <div className={styles.eventCardContent}>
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

        {presentation && presentationStatus && (
          <button
            type="button"
            className={styles.eventCard}
            style={
              { "--event-card-tint": themeColorHex } as React.CSSProperties
            }
            onClick={handleGoToEvent}
          >
            <div
              className={`${styles.eventCardBg} ${styles.eventCardBgFallback}`}
              style={{
                backgroundImage: `url(${images.event_images.illustrations.live_event_popover_abstract_background_fallback_mid_banner})`,
              }}
            />
            <div className={styles.eventCardOverlay} />
            <div className={styles.eventCardContent}>
              <span className={styles.eventCardName}>{presentation.name}</span>
              <span className={styles.eventCardMeta}>
                <FaPersonChalkboard size={12} />
                Apresentação · {presentationStatus.label}
              </span>
            </div>
          </button>
        )}

        {occurrence && (
          <button
            type="button"
            className={styles.sessionBanner}
            style={
              {
                "--session-banner-image": `url(${images.event_images.illustrations.live_event_popover_session_mid_banner})`,
              } as React.CSSProperties
            }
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
                badge: member.isLeader ? AVATAR_BADGE_PRESETS.leader : undefined,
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
          disabled={!event && !presentation}
        >
          {presentation ? "Ver apresentação" : "Ver evento"}
        </Button>
        <Button
          scheme="neutral"
          variant="filled"
          className={styles.footerButton}
          onClick={handleGoToProject}
          disabled={!event && !presentation}
        >
          {presentation ? "Projetos da apresentação" : "Ver projeto"}
        </Button>
      </div>
    </BasePopover>
  );
};

export default EvaluationInfoPopover;
