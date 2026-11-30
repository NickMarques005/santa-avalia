import React, { useState } from "react";
import styles from "./ProjectEvaluationsSection.module.scss";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import AlertMessage from "@/shared/components/feedback/message/AlertMessage";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import type {
  PublicEvaluationsAccess,
  PublicEvaluationsAccessState,
  PublicProjectEvaluation,
} from "@/features/projects/types/project.public.types";
import ProjectEvaluationCard from "@/features/main/pages/PublicProjectDetailsPage/components/ProjectEvaluationCard";
import Button from "@/shared/components/controls/toggle/button/Button";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import { getEventPostEventPath } from "@/shared/constants/paths/app/event/eventPaths";
import { useModalManager } from "@/app/contexts/global/ui/ModalManagerContext";
import useUpdateEventSettings from "@/features/events/services/useUpdateEventSettings.api";
import { requestToastService } from "@/resources/toast/requestToastService";
import {
  LuClipboardList,
  LuGlobe,
  LuInfo,
  LuLock,
  LuMegaphone,
} from "react-icons/lu";

interface ProjectEvaluationsSectionProps {
  evaluations: PublicProjectEvaluation[];
  access: PublicEvaluationsAccess;
  /** Escala das notas (a do `avgGrade` do projeto). */
  maxScore?: number | null;
  /** Recarrega o projeto depois de mudar a visibilidade (a resposta muda o `evaluationsAccess`). */
  onAccessChanged?: () => void;
}

const EMPTY_STATE: Record<
  Exclude<PublicEvaluationsAccessState, "visible">,
  { title: string; description: string }
> = {
  no_evaluations: {
    title: "Nenhuma avaliação enviada",
    description: "Este projeto não recebeu avaliações enviadas.",
  },
  event_not_finished: {
    title: "Avaliações ainda não disponíveis",
    description:
      "As avaliações aparecem depois que o evento terminar e os resultados forem publicados.",
  },
  results_unpublished: {
    title: "Resultados ainda não publicados",
    description: "O organizador ainda não publicou os resultados deste evento.",
  },
  authors_only: {
    title: "Avaliações restritas aos autores",
    description:
      "Neste evento, só os autores do projeto e a organização veem as avaliações. Se você é autor, entre com o e-mail cadastrado no projeto.",
  },
};

// Por que esta pessoa vê a lista mesmo sem "Avaliações públicas" ligado.
const restrictedNote = (access: PublicEvaluationsAccess): string | null => {
  if (access.preview || access.feedbackPublic) return null;
  if (access.audience === "author")
    return "Você vê estas avaliações porque é autor do projeto. O público não vê.";
  if (access.audience === "manager")
    return "Visível só para os autores e a organização do evento. O público não vê.";
  return null;
};

const ProjectEvaluationsSection: React.FC<ProjectEvaluationsSectionProps> = ({
  evaluations,
  access,
  maxScore,
  onAccessChanged,
}) => {
  const { openModal, closeModal } = useModalManager();
  const [isPublishing, setIsPublishing] = useState(false);
  const updateSettings = useUpdateEventSettings();
  const eventId = access.settingsEventId;

  // Mesmo campo de Configurações → Avaliação → "Avaliações públicas"; só aparece p/ quem tem canManageSettings.
  const makeEvaluationsPublic = async () => {
    if (!eventId) return;
    setIsPublishing(true);
    try {
      await updateSettings.mutateAsync({
        id: eventId,
        payload: { evaluation: { feedbackVisibleToPublic: true } },
      });
      requestToastService.success(
        "Agora qualquer visitante vê as avaliações dos projetos deste evento.",
        "Avaliações públicas",
      );
      onAccessChanged?.();
    } catch (err) {
      requestToastService.error(
        err instanceof Error && err.message
          ? err.message
          : "Não foi possível tornar as avaliações públicas.",
      );
    } finally {
      setIsPublishing(false);
    }
  };

  const confirmMakePublic = () => {
    const modalId = openModal({
      type: "CONFIRM_DIALOG",
      props: {
        titleMessage: "Tornar as avaliações públicas?",
        description:
          "Vale para todos os projetos do evento: qualquer visitante passa a ver as avaliações enviadas e os comentários gerais (exceto os que você ocultou). Dá para desfazer em Configurações → Avaliação.",
        cancelText: "Cancelar",
        confirmText: "Tornar públicas",
        icon: <LuGlobe />,
        onCancel: () => closeModal(modalId),
        onConfirm: () => {
          closeModal(modalId);
          void makeEvaluationsPublic();
        },
      },
    });
  };

  const empty = access.state === "visible" ? null : EMPTY_STATE[access.state];
  const note = restrictedNote(access);
  const anonymousToPublic =
    access.audience === "manager" && access.evaluatorsAnonymous;

  return (
    <PageSectionCard
      title="Avaliações"
    >
      <div className={styles.body}>
        {access.preview && (
          <AlertMessage
            variant="warning"
            icon={LuLock}
            compact
            title="Prévia — bloqueado ao público"
            description="Os resultados deste evento ainda não foram publicados. Só a organização vê a nota e as avaliações abaixo."
            actions={
              access.publishEventId ? (
                <ButtonLink
                  to={getEventPostEventPath(access.publishEventId)}
                  size="xs"
                  variant="glass"
                  scheme="primary"
                  radius="pill"
                  leftIcon={LuMegaphone}
                >
                  Publicar resultados
                </ButtonLink>
              ) : undefined
            }
          />
        )}
        {note && (
          <AlertMessage
            variant="danger"
            icon={LuInfo}
            compact
            description={note}
            actions={
              access.audience === "manager" && eventId ? (
                <Button
                  size="xs"
                  variant="glass"
                  scheme="primary"
                  radius="pill"
                  leftIcon={LuGlobe}
                  loading={isPublishing}
                  onClick={confirmMakePublic}
                >
                  Tornar públicas
                </Button>
              ) : undefined
            }
          />
        )}

        {empty ? (
          <EmptyStateFallback
            size="compact"
            variant="minimal"
            icon={<LuClipboardList size={28} color="#d1d5db" />}
            title={empty.title}
            description={empty.description}
            centered
          />
        ) : (
          <div className={styles.list}>
            {evaluations.map((ev) => (
              <ProjectEvaluationCard
                key={ev.id}
                evaluation={ev}
                maxScore={maxScore}
                anonymousToPublic={anonymousToPublic}
              />
            ))}
          </div>
        )}
      </div>
    </PageSectionCard>
  );
};
export default ProjectEvaluationsSection;
