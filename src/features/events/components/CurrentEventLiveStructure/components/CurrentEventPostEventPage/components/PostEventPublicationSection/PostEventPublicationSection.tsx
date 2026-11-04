import React from "react";
import clsx from "clsx";
import styles from "./PostEventPublicationSection.module.scss";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import Button from "@/shared/components/controls/toggle/button/Button";
import TextBadge from "@/shared/components/primitives/badge/TextBadge";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel";
import { useCopyToClipboard } from "@/shared/hooks/ui/useCopyToClipboard";
import { useInfoToast } from "@/shared/hooks/toast/useInfoToast";
import { publicEventUrl } from "@/features/main/constants/publicEventPaths";
import { formatEventScheduleDateTime } from "@/features/events/helpers/formatEventSchedule.helper";
import { usePostEventPublication } from "@/features/events/hooks/usePostEventPublication";
import { LuCheck, LuCopy, LuExternalLink, LuEyeOff, LuLock, LuMegaphone } from "react-icons/lu";
import type { EventLiveData } from "@/features/events/types/event.live.types";

interface PostEventPublicationSectionProps {
  event: EventLiveData;
}

// Fase 6 — o organizador decide QUANDO a nota média e o ranking ficam visíveis (separado do encerramento). Só quem
// gerencia o ciclo de vida vê esta seção; os demais acompanham pelo painel "Resultado do evento".
const PostEventPublicationSection: React.FC<PostEventPublicationSectionProps> = ({ event }) => {
  const publication = usePostEventPublication(event);
  const { copy } = useCopyToClipboard();
  const { show } = useInfoToast();

  if (!publication.canManage) return null;

  const { isPublished, publishedAt, blockedReason, isPending } = publication;
  const publicUrl = publicEventUrl(event.slug);

  const handleCopy = async () => {
    const ok = await copy(publicUrl);
    show(ok ? "Link do evento copiado." : "Não foi possível copiar o link.");
  };

  return (
    <>
      <PageSectionCard
        title="Publicação dos resultados"
        description="Decida quando a nota média e o ranking dos projetos ficam visíveis na página pública do evento."
        icon={LuMegaphone}
        hasDivider={false}
        variant="plain"
      >
        <div className={clsx(styles.panel, isPublished && styles.published)}>
          <div className={styles.body}>
            <div className={styles.statusRow}>
              {isPublished ? (
                <>
                  <LuCheck size={15} aria-hidden="true" className={styles.statusIcon} />
                  <TextBadge text="Resultados publicados" className={styles.publishedBadge} />
                </>
              ) : (
                <>
                  <LuLock size={15} aria-hidden="true" className={styles.statusIcon} />
                  <TextBadge text="Resultados internos" className={styles.internalBadge} />
                </>
              )}
            </div>

            {isPublished ? (
              <p className={styles.text}>
                Publicados em{" "}
                <strong>{publishedAt ? formatEventScheduleDateTime(publishedAt, publication.timezone) : "—"}</strong>.
                Enquanto estiverem publicados, descartar ou restaurar avaliações fica bloqueado — retire a publicação para
                revisar.
              </p>
            ) : blockedReason ? (
              <p className={styles.text}>{blockedReason}</p>
            ) : (
              <p className={styles.text}>
                Hoje só a equipe vê o resultado. Ao publicar, a nota média e a posição de cada projeto aparecem na página
                pública, e organizadores, avaliadores e autores com conta são avisados.
              </p>
            )}
          </div>

          <div className={styles.actions}>
            {isPublished ? (
              <>
                <Button
                  scheme="neutral"
                  variant="outline"
                  leftIcon={LuExternalLink}
                  onClick={() => window.open(publicUrl, "_blank", "noopener,noreferrer")}
                >
                  Ver página pública
                </Button>
                <Button scheme="neutral" variant="ghost" leftIcon={LuCopy} onClick={handleCopy}>
                  Copiar link
                </Button>
                <Button
                  scheme="neutral"
                  variant="outline"
                  leftIcon={LuEyeOff}
                  loading={isPending}
                  onClick={publication.requestUnpublish}
                >
                  Retirar publicação
                </Button>
              </>
            ) : (
              <Button
                scheme="primary"
                variant="filled"
                leftIcon={LuMegaphone}
                disabled={!!blockedReason}
                loading={isPending}
                onClick={publication.requestPublish}
              >
                Publicar resultados
              </Button>
            )}
          </div>
        </div>
      </PageSectionCard>

      <ConfirmationFloatingPanel {...publication.confirmationProps} />
    </>
  );
};

export default PostEventPublicationSection;
