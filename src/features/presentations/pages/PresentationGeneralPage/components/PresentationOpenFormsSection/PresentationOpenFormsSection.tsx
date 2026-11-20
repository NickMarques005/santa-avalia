import React, { useMemo, useState } from "react";
import { TbFileDescription } from "react-icons/tb";
import { LuHand } from "react-icons/lu";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import Button from "@/shared/components/controls/toggle/button/Button";
import ListPager from "@/shared/components/navigation/pagination/ListPager";
import { useNavigationHelper } from "@/shared/hooks/navigation/helper/useNavigationHelper";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { CompleteEvaluationsPaths } from "@/features/evaluations/constants/evaluationPaths";
import ProjectThumb from "@/features/projects/components/ProjectThumb";
import EvaluationStatusPill from "@/features/evaluations/components/_shared/EvaluationStatusPill";
import { useClaimPresentationForm, useListOpenPresentationForms } from "@/features/presentations/services/presentation.api";
import type { Presentation, PresentationOpenForm, PresentationProject } from "@/features/presentations/types/presentation.types";
import { isProjectReleased } from "../../helpers/presentationEvaluation.helpers";
// Mesmo card de "Minhas avaliações" (o foco é o formulário; o projeto na linha menor).
import card from "../PresentationMyEvaluationsSection/components/PresentationMyEvaluationCard/PresentationMyEvaluationCard.module.scss";
import styles from "./PresentationOpenFormsSection.module.scss";
import { OPEN_FORMS_PAGE_SIZE as PAGE_SIZE } from "../../hooks/usePresentationGeneralInitialLoading";


interface PresentationOpenFormsSectionProps {
  presentation: Presentation;
  projects: PresentationProject[];
}

// Formulários sem avaliador (vínculos abertos): qualquer participante pega um e passa a ser o avaliador dele.
// Some quando não há nenhum aberto.
const PresentationOpenFormsSection: React.FC<PresentationOpenFormsSectionProps> = ({ presentation, projects }) => {
  const [page, setPage] = useState(1);
  const [claimingKey, setClaimingKey] = useState<string | null>(null);
  const { navigateTo } = useNavigationHelper();
  const { error } = useRequestToast();
  const claim = useClaimPresentationForm();
  const { data, isPlaceholderData } = useListOpenPresentationForms(presentation.id, { page, limit: PAGE_SIZE, live: true });
  const items = data?.data ?? [];
  const meta = data?.meta;
  const projectById = useMemo(() => new Map(projects.map((p) => [p.id, p])), [projects]);

  if (!meta || meta.total === 0) return null;

  const take = async ({ projectId, formId }: PresentationOpenForm) => {
    setClaimingKey(`${projectId}:${formId}`);
    try {
      const response = await claim.mutateAsync({ presentationId: presentation.id, projectId, formId });
      const evaluationId = response.data?.evaluationId;
      if (evaluationId) navigateTo(CompleteEvaluationsPaths.MAKE_EVALUATION.replace(":evaluationId", encodeURIComponent(evaluationId)));
    } catch (e) {
      error(e instanceof Error && e.message ? e.message : "Não foi possível pegar este formulário.");
    } finally {
      setClaimingKey(null);
    }
  };

  return (
    <CustomWrapper fullHeight={false}>
      <ContentSection
        title="Disponíveis para avaliar"
        description="Formulários sem avaliador definido. Quem pegar fica com ele — dá para desistir enquanto não enviar."
      >
        <div className={styles.scroll}>
          <ul className={styles.grid} aria-busy={isPlaceholderData}>
            {items.map((item) => {
              const project = projectById.get(item.projectId);
              const form = project?.forms?.find((f) => f.id === item.formId);
              const waiting = !isProjectReleased(presentation, item.projectId);
              const key = `${item.projectId}:${item.formId}`;
              return (
                <li key={key} className={card.card} data-thumb-host>
                  <span className={card.icon} aria-hidden="true">
                    <TbFileDescription size={22} />
                  </span>
                  <div className={card.body}>
                    <div className={card.head}>
                      <span className={card.titleBlock}>
                        <span className={card.title} title={form?.title}>
                          {form?.title ?? "Formulário"}
                        </span>
                        {!!form?.questionCount && (
                          <span className={card.questions}>
                            {form.questionCount} {form.questionCount === 1 ? "pergunta" : "perguntas"}
                          </span>
                        )}
                      </span>
                    </div>
                    <span className={card.project} title={project?.name}>
                      <ProjectThumb url={project?.image?.url} size={22} />
                      <span className={card.projectName}>{project?.name ?? "Projeto"}</span>
                    </span>
                    <div className={card.footer}>
                      <EvaluationStatusPill status="available" label={waiting ? "Aguardando a vez" : "Aberto"} />
                      <span className={card.actions}>
                        <Button
                          size="sm"
                          leftIcon={LuHand}
                          disabled={waiting || (claim.isPending && claimingKey !== key)}
                          loading={claimingKey === key}
                          onClick={() => void take(item)}
                        >
                          Pegar e avaliar
                        </Button>
                      </span>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
        <ListPager meta={meta} page={page} onPageChange={setPage} disabled={isPlaceholderData} />
      </ContentSection>
    </CustomWrapper>
  );
};

export default PresentationOpenFormsSection;
