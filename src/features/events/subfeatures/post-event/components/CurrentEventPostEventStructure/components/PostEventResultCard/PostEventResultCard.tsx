import React from "react";
import clsx from "clsx";
import { LuExternalLink, LuEyeOff, LuLock, LuMegaphone } from "react-icons/lu";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import Button from "@/shared/components/controls/toggle/button/Button";
import { publicEventUrl } from "@/features/main/constants/publicEventPaths";
import { formatEventScheduleDateTime } from "@/features/events/helpers/formatEventSchedule.helper";
import type { usePostEventPublication } from "@/features/events/hooks/usePostEventPublication";
import images from "@/shared/utils/ui/images/images";
import type { PostEventResultSummary } from "@/features/events/types/event.postEvent.types";
import { useGetAwards } from "@/features/awards/services/awards.api";
import ResultPreviewIllustration from "./components/ResultPreviewIllustration";
import { buildResultPreviewData } from "./helpers/resultPreviewData";
import styles from "./PostEventResultCard.module.scss";

interface PostEventResultCardProps {
  eventId: string;
  eventName: string;
  eventSlug: string;
  /** `settings.evaluation.showGradesToPublic`. */
  gradesPublic: boolean;
  result: PostEventResultSummary | null;
  publication: ReturnType<typeof usePostEventPublication>;
}

// Prévia da página pública de resultados, no topo do card. Sem nenhuma nota (ou sem acesso às notas) a prévia
// fica em placeholder e ganha o recorte circular com o ícone 3D no canto inferior esquerdo.
const ResultPreview: React.FC<{ notched: boolean; children: React.ReactNode }> = ({ notched, children }) => (
  <div className={clsx(styles.previewArea, notched && styles.previewNotched)} aria-hidden="true">
    <div className={styles.preview}>{children}</div>
    {notched && (
      <img
        className={styles.previewIllustration}
        src={images.event_images.illustrations.post_event_results_illustration}
        alt=""
        decoding="async"
      />
    )}
  </div>
);

const PostEventResultCard: React.FC<PostEventResultCardProps> = ({
  eventId,
  eventName,
  eventSlug,
  gradesPublic,
  result,
  publication,
}) => {
  const openPublicPage = () => window.open(publicEventUrl(eventSlug), "_blank", "noopener,noreferrer");
  const hasGrades = (result?.gradedCount ?? 0) > 0;
  const isPublished = Boolean(result?.publishedAt);
  // Mesma query da seção de premiação (cache compartilhado); quem não gerencia só a recebe depois da divulgação.
  const { data: awardsList } = useGetAwards({ type: "event", id: eventId }, publication.canManage || isPublished);
  // Sem nenhuma nota, notas e premiação ficam em placeholder. Quem não gerencia nunca recebe notas (só o prêmio).
  const previewData = hasGrades ? buildResultPreviewData(awardsList) : { projects: [], awards: [] };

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

    const hidden = result.visibility === "hidden";
    const preview = (
      <ResultPreview notched={hidden || !publication.canManage || (!hasGrades && !isPublished)}>
        <ResultPreviewIllustration
          eventName={eventName}
          status={isPublished ? "published" : "ready"}
          audience={publication.canManage ? "management" : "participant"}
          gradesPublic={gradesPublic}
          maxScore={result.maxScore}
          projects={previewData.projects}
          awards={previewData.awards}
        />
      </ResultPreview>
    );

    if (hidden) {
      return (
        <div className={styles.stack}>
          {preview}
          <div className={styles.text}>
            <h4>Os organizadores ainda não divulgaram o resultado</h4>
            <p>{publication.blockedReason ?? "A premiação e as notas ficam ocultas até a divulgação oficial."}</p>
            {publication.canManage && <div className={styles.actions}>{publishButton}</div>}
          </div>
        </div>
      );
    }

    return (
      <div className={styles.stack}>
        {preview}
        <div className={styles.text}>
          <h4>
            {!hasGrades && !isPublished
              ? "Nenhum projeto recebeu nota"
              : isPublished
                ? "Resultado divulgado"
                : "Resultado pronto para divulgar"}
          </h4>
          <p>
            {isPublished
              ? `Divulgado em ${formatEventScheduleDateTime(result.publishedAt!, publication.timezone)}. A premiação está na página pública do evento.`
              : publication.blockedReason ??
                (hasGrades
                  ? `A divulgação mostra a premiação a todos os participantes. Até lá, só a gestão vê as notas (${result.gradedCount} de ${result.totalProjects} projetos com nota).`
                  : `Nenhum de ${result.totalProjects} projetos recebeu nota — dá para divulgar uma premiação escolhida à mão.`)}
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
