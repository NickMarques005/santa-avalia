import React, { useRef } from "react";
import clsx from "clsx";
import { LuExternalLink, LuEyeOff, LuLock, LuMedal, LuMegaphone, LuTrophy } from "react-icons/lu";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import InfoPopover from "@/shared/components/overlay/popover/InfoPopover";
import { useHoverPopover } from "@/shared/hooks/ui/popover/useHoverPopover";
import Button from "@/shared/components/controls/toggle/button/Button";
import { publicEventUrl } from "@/features/main/constants/publicEventPaths";
import { formatEventScheduleDateTime } from "@/features/events/helpers/formatEventSchedule.helper";
import type { usePostEventPublication } from "@/features/events/hooks/usePostEventPublication";
import images from "@/shared/utils/ui/images/images";
import type { PostEventPodiumItem, PostEventResultSummary } from "@/features/events/types/event.postEvent.types";
import { formatScore } from "../../helpers/postEventDisplay.helper";
import PostEventProjectAvatar from "../PostEventProjectAvatar";
import styles from "./PostEventResultCard.module.scss";

interface PostEventResultCardProps {
  eventSlug: string;
  result: PostEventResultSummary | null;
  publication: ReturnType<typeof usePostEventPublication>;
}

// Ordem visual do pódio: 2º, 1º, 3º.
const PODIUM_SLOTS = [2, 1, 3] as const;
const MEDALS: Record<(typeof PODIUM_SLOTS)[number], string> = {
  1: images.event_images.illustrations.event_medal_gold_illustration,
  2: images.event_images.illustrations.event_medal_silver_illustration,
  3: images.event_images.illustrations.event_medal_copper_illustration,
};

// Avatar do projeto no pódio: hover (com ponte pro balão) ou clique abre o resumo.
const PodiumEntry: React.FC<{ entry: PostEventPodiumItem }> = ({ entry }) => {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const { isOpen, close, triggerHandlers, contentHandlers } = useHoverPopover();
  const place = entry.tied ? `${entry.rank}º lugar (empate)` : `${entry.rank}º lugar`;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className={styles.avatarButton}
        aria-label={`${entry.projectName}, ${place}`}
        aria-expanded={isOpen}
        {...triggerHandlers}
      >
        <PostEventProjectAvatar image={entry.projectImage} size="sm" className={styles.avatar} />
      </button>
      <InfoPopover
        isOpen={isOpen}
        onClose={close}
        triggerRef={triggerRef}
        icon={entry.rank === 1 ? LuTrophy : LuMedal}
        scheme={entry.rank === 1 ? "warning" : "neutral"}
        title={entry.projectName}
        description={
          <>
            {place} · Nota consolidada <strong>{formatScore(entry.score)}</strong>
          </>
        }
        placement="top"
        onMouseEnter={contentHandlers.onMouseEnter}
        onMouseLeave={contentHandlers.onMouseLeave}
      />
    </>
  );
};

const Podium: React.FC<{ items: PostEventPodiumItem[]; locked?: boolean }> = ({ items, locked = false }) => (
  <div className={clsx(styles.podium, locked && styles.podiumLocked)} aria-hidden={locked}>
    <div className={styles.stage}>
      {PODIUM_SLOTS.map((slot) => {
        const entries = items.filter((item) => item.rank === slot);
        return (
          <div key={slot} className={clsx(styles.step, styles[`step${slot}`])}>
            {!locked && entries.length > 0 && (
              <div className={styles.stepInfo}>
                <div className={styles.avatars}>
                  {entries.map((entry) => (
                    <PodiumEntry key={entry.projectId} entry={entry} />
                  ))}
                </div>
                <strong className={styles.stepScore}>{formatScore(entries[0].score)}</strong>
              </div>
            )}
            <div className={styles.block}>
              {locked && slot === 1 ? (
                <span className={styles.lock}>
                  <LuLock size={13} />
                </span>
              ) : (
                <img className={styles.medal} src={MEDALS[slot]} alt="" aria-hidden="true" decoding="async" />
              )}
            </div>
          </div>
        );
      })}
    </div>
  </div>
);

const ResultIllustration: React.FC = () => (
  <img
    className={styles.illustration}
    src={images.event_images.illustrations.post_event_results_illustration}
    alt=""
    aria-hidden="true"
    decoding="async"
  />
);

const PostEventResultCard: React.FC<PostEventResultCardProps> = ({ eventSlug, result, publication }) => {
  const openPublicPage = () => window.open(publicEventUrl(eventSlug), "_blank", "noopener,noreferrer");
  const hasPodium = (result?.podium.length ?? 0) > 0;
  const isPublished = Boolean(result?.publishedAt);

  const publishButton = (
    <Button
      scheme="primary"
      variant="filled"
      leftIcon={LuMegaphone}
      disabled={!!publication.blockedReason}
      loading={publication.isPending}
      onClick={publication.requestPublish}
    >
      Divulgar resultado
    </Button>
  );

  const renderBody = () => {
    if (!result) return <p className={styles.muted}>Carregando o resultado…</p>;

    if (result.visibility === "hidden") {
      return (
        <div className={styles.split}>
          <div className={styles.text}>
            <ResultIllustration />
            <h4>Os organizadores ainda não divulgaram o resultado</h4>
            <p>{publication.blockedReason ?? "A classificação e as notas ficam ocultas até a divulgação oficial."}</p>
            {publication.canManage && <div className={styles.actions}>{publishButton}</div>}
          </div>
          <Podium items={[]} locked />
        </div>
      );
    }

    return (
      <div className={styles.split}>
        <div className={styles.text}>
          <ResultIllustration />
          <h4>
            {!hasPodium
              ? "Nenhum projeto recebeu nota"
              : isPublished
                ? "Resultado divulgado"
                : "Resultado pronto para divulgar"}
          </h4>
          <p>
            {isPublished
              ? `Divulgado em ${formatEventScheduleDateTime(result.publishedAt!, publication.timezone)}. A nota e a posição de cada projeto estão na página pública.`
              : publication.blockedReason ??
                (hasPodium
                  ? `A divulgação permite que todos os participantes vejam o desempenho dos projetos. Até lá, só a gestão vê as notas (${result.rankedCount} de ${result.totalProjects} projetos com nota).`
                  : `${result.rankedCount} de ${result.totalProjects} projetos com nota. Só a gestão vê o resultado até a divulgação.`)}
          </p>

          <div className={styles.actions}>
            {publication.canManage && !isPublished && publishButton}
            {isPublished && (
              <Button scheme="neutral" variant="outline" leftIcon={LuExternalLink} onClick={openPublicPage}>
                Ver página pública
              </Button>
            )}
            {publication.canManage && isPublished && (
              <Button
                scheme="neutral"
                variant="ghost"
                leftIcon={LuEyeOff}
                loading={publication.isPending}
                onClick={publication.requestUnpublish}
              >
                Retirar divulgação
              </Button>
            )}
          </div>
        </div>
        {hasPodium && <Podium items={result.podium} />}
      </div>
    );
  };

  return (
    <ContentSection
      title="Resultado do evento"
      compact
      className={styles.card}
      headerSmallContent={
        <span className={clsx(styles.access, isPublished && styles.accessPublic)}>
          {isPublished ? <LuExternalLink size={12} aria-hidden="true" /> : <LuLock size={12} aria-hidden="true" />}
          {isPublished ? "Público" : "Acesso restrito"}
        </span>
      }
    >
      {renderBody()}
    </ContentSection>
  );
};

export default PostEventResultCard;
