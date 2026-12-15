import React from "react";
import clsx from "clsx";
import { format, formatDistanceToNowStrict, parseISO } from "date-fns";
import { ptBR } from "date-fns/locale";
import { LuArrowRight, LuCircleAlert, LuCircleCheck, LuClipboardPen, LuFolder, LuUsers } from "react-icons/lu";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import ProjectCoverAvatar from "@/shared/components/display/project/ProjectCoverAvatar";
import { AWARD_ICONS } from "@/features/awards/constants/awardIcons";
import { getPresentationStatusDisplay } from "@/features/presentations/helpers/presentationStatusDisplay";
import { presentationPath } from "@/features/presentations/constants/presentationPaths";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { formatCount } from "@/shared/utils/string/pluralize";
import images from "@/shared/utils/ui/images/images";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";
import { makeEvaluationPath, READINESS_LABEL } from "../../constants/presentationActions.config";
import type { HomeLivePresentation, HomePresentationResult, HomeUpcomingPresentation } from "../../types";
import styles from "./PresentationHighlight.module.scss";

const LIVE_STATUS = getPresentationStatusDisplay({ status: "in_progress", period: null });
const SCHEDULED_STATUS = getPresentationStatusDisplay({ status: "draft", period: { startDate: "x" } });
const FINISHED_STATUS = getPresentationStatusDisplay({ status: "finished", period: null });

const formatScore = (value: number) => value.toLocaleString("pt-BR", { maximumFractionDigits: 2 });

// ── Ao vivo ────────────────────────────────────────────────────────────────

export const LiveHighlight: React.FC<{ live: HomeLivePresentation; extraLiveCount: number }> = ({ live, extraLiveCount }) => {
  const percent = live.projectCount > 0 ? Math.round((live.presentedCount / live.projectCount) * 100) : 0;
  const cta = live.myCurrentEvaluationId
    ? { to: makeEvaluationPath(live.myCurrentEvaluationId), label: "Avaliar agora" }
    : { to: presentationPath(live.id), label: live.canManage ? "Acompanhar" : "Abrir apresentação" };

  return (
    <article className={clsx(styles.card, styles.live)}>
      {live.image && <img src={live.image} alt="" className={styles.liveCover} />}
      <div className={styles.liveOverlay} aria-hidden />

      <div className={styles.liveBody}>
        <div className={styles.topRow}>
          <EventResourceStatusBadge label={LIVE_STATUS.label} icon={LIVE_STATUS.icon} variant={LIVE_STATUS.variant} />
          {extraLiveCount > 0 && (
            <ButtonLink to={CompleteDesktopPaths.WORKSPACE_MY_PRESENTATIONS} variant="ghost" scheme="white" size="sm">
              +{extraLiveCount} ao vivo
            </ButtonLink>
          )}
        </div>

        <h3 className={styles.liveTitle}>{live.name}</h3>

        <div className={styles.nowPresenting}>
          {live.currentProject ? (
            <>
              <ProjectCoverAvatar image={live.currentProject.image} size="sm" />
              <span className={styles.nowText}>
                <span className={styles.nowLabel}>Apresentando agora</span>
                <span className={styles.nowName}>{live.currentProject.name}</span>
              </span>
            </>
          ) : (
            <span className={styles.nowText}>
              <span className={styles.nowLabel}>Intervalo</span>
              <span className={styles.nowName}>Aguardando o próximo projeto</span>
            </span>
          )}
        </div>

        <div className={styles.progress}>
          <div className={styles.progressMeta}>
            <span>{live.presentedCount} de {live.projectCount} apresentados</span>
            <span>{percent}%</span>
          </div>
          <div className={styles.progressTrack} role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
            <span className={styles.progressFill} style={{ width: `${percent}%` }} />
          </div>
        </div>

        <div className={styles.liveFooter}>
          <span className={styles.pendingChip}>
            <LuClipboardPen size={13} />
            {live.myPendingCount > 0
              ? formatCount(live.myPendingCount, "avaliação sua pendente", "avaliações suas pendentes")
              : "Nada pendente para você"}
          </span>
          <ButtonLink to={cta.to} scheme="white" size="sm">
            {cta.label}
            <LuArrowRight size={14} />
          </ButtonLink>
        </div>
      </div>
    </article>
  );
};

// ── Próxima ────────────────────────────────────────────────────────────────

export const UpcomingHighlight: React.FC<{ upcoming: HomeUpcomingPresentation }> = ({ upcoming }) => {
  const date = parseISO(upcoming.startDate);
  const missing = upcoming.readiness.filter((r) => !r.ok).length;

  return (
    <article className={clsx(styles.card, styles.soft)}>
      <div className={styles.topRow}>
        <EventResourceStatusBadge label={SCHEDULED_STATUS.label} icon={SCHEDULED_STATUS.icon} variant={SCHEDULED_STATUS.variant} />
        <span className={styles.countdown}>{formatDistanceToNowStrict(date, { locale: ptBR, addSuffix: true })}</span>
      </div>

      <div className={styles.upcomingHead}>
        <div className={styles.dateBlock} aria-hidden>
          <span className={styles.dateDay}>{format(date, "dd")}</span>
          <span className={styles.dateMonth}>{format(date, "MMM", { locale: ptBR })}</span>
        </div>
        <div className={styles.upcomingInfo}>
          <h3 className={styles.title}>{upcoming.name}</h3>
          <span className={styles.meta}>
            <LuFolder size={13} /> {formatCount(upcoming.projectCount, "projeto", "projetos")}
            <LuUsers size={13} /> {formatCount(upcoming.participantCount, "participante", "participantes")}
          </span>
          <span className={styles.metaMuted}>{format(date, "EEEE, HH:mm", { locale: ptBR })}</span>
        </div>
      </div>

      {upcoming.canManage && upcoming.readiness.length > 0 && (
        <ul className={styles.readiness}>
          {upcoming.readiness.map((r) => (
            <li key={r.key} className={clsx(styles.readinessItem, !r.ok && styles.readinessMissing)}>
              {r.ok ? <LuCircleCheck size={14} /> : <LuCircleAlert size={14} />}
              {READINESS_LABEL[r.key]}
            </li>
          ))}
        </ul>
      )}

      <div className={styles.footer}>
        <ButtonLink
          to={presentationPath(upcoming.id, upcoming.canManage && missing > 0 ? "recursos" : "geral")}
          scheme="primary"
          size="sm"
        >
          {upcoming.canManage && missing > 0 ? "Configurar" : "Ver apresentação"}
          <LuArrowRight size={14} />
        </ButtonLink>
      </div>
    </article>
  );
};

// ── Resultado recente ──────────────────────────────────────────────────────

export const ResultHighlight: React.FC<{ result: HomePresentationResult }> = ({ result }) => (
  <article className={clsx(styles.card, styles.soft)}>
    <div className={styles.topRow}>
      <EventResourceStatusBadge label={FINISHED_STATUS.label} icon={FINISHED_STATUS.icon} variant={FINISHED_STATUS.variant} />
      <span className={styles.countdown}>{formatRelativeTimeFromNow(result.finishedAt)}</span>
    </div>

    <div className={styles.resultHead}>
      <h3 className={styles.title}>{result.name}</h3>
      {result.average != null && (
        <span className={styles.average}>
          <strong>{formatScore(result.average)}</strong>
          <span>/{result.maxGrade} média</span>
        </span>
      )}
    </div>

    {/* Premiação (não pódio): um prêmio por linha com os projetos premiados. */}
    {result.awards.length === 0 ? (
      <p className={styles.noAwards}>Nenhuma premiação divulgada nesta apresentação.</p>
    ) : (
      <ul className={styles.awards}>
        {result.awards.slice(0, 3).map((award) => {
          const Icon = AWARD_ICONS[award.icon]?.icon ?? AWARD_ICONS.trophy.icon;
          const [first, ...others] = award.winners;
          return (
            <li key={award.id} className={styles.awardRow}>
              <span className={styles.awardIcon} aria-hidden="true">
                <Icon size={15} />
              </span>
              <ProjectCoverAvatar image={first?.image ?? null} size="sm" className={styles.awardCover} />
              <span className={styles.awardText}>
                <span className={styles.awardName}>{award.name}</span>
                <span className={styles.awardWinners}>
                  {first?.name}
                  {others.length > 0 && ` +${others.length}`}
                </span>
              </span>
            </li>
          );
        })}
      </ul>
    )}

    <div className={styles.footer}>
      <ButtonLink to={presentationPath(result.id, "resultados")} variant="outline" scheme="neutral" size="sm">
        Ver resultados
        <LuArrowRight size={14} />
      </ButtonLink>
    </div>
  </article>
);

// ── Nada em destaque (há pendências na lista, mas nada ao vivo/agendado/encerrado) ──

export const IdleHighlight: React.FC = () => (
  <article className={clsx(styles.card, styles.soft, styles.idle)}>
    <img src={images.presentation_images.presentation_colorful_icon} alt="" className={styles.idleIcon} />
    <h3 className={styles.title}>Nenhuma apresentação ao vivo</h3>
    <p className={styles.metaMuted}>Quando uma apresentação começar, ela aparece aqui com o projeto da vez.</p>
  </article>
);
