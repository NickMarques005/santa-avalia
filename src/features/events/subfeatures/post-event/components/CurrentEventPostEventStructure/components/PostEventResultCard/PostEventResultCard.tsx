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
import styles from "./PostEventResultCard.module.scss";

interface PostEventResultCardProps {
  eventSlug: string;
  result: PostEventResultSummary | null;
  publication: ReturnType<typeof usePostEventPublication>;
}

const ResultIllustration: React.FC = () => (
  <img
    className={styles.illustration}
    src={images.event_images.illustrations.post_event_results_illustration}
    alt=""
    aria-hidden="true"
    decoding="async"
  />
);

// Prévia da tela de resultados (a imagem entra depois). No card estreito a ilustração sai da coluna do texto
// e vem para cá, no recorte circular do canto inferior esquerdo da prévia.
const ResultPreview: React.FC = () => (
  <div className={styles.previewArea} aria-hidden="true">
    <div className={styles.preview} />
    <img
      className={styles.previewIllustration}
      src={images.event_images.illustrations.post_event_results_illustration}
      alt=""
      decoding="async"
    />
  </div>
);

const PostEventResultCard: React.FC<PostEventResultCardProps> = ({ eventSlug, result, publication }) => {
  const openPublicPage = () => window.open(publicEventUrl(eventSlug), "_blank", "noopener,noreferrer");
  const hasGrades = (result?.gradedCount ?? 0) > 0;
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
            <p>{publication.blockedReason ?? "A premiação e as notas ficam ocultas até a divulgação oficial."}</p>
            {publication.canManage && <div className={styles.actions}>{publishButton}</div>}
          </div>
          <ResultPreview />
        </div>
      );
    }

    return (
      <div className={styles.split}>
        <div className={styles.text}>
          <ResultIllustration />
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
        <ResultPreview />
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
