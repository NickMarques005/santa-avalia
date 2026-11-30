import React from "react";
import styles from "./MakeEvaluationNotices.module.scss";
import { EvaluationDetailBundle } from "@/features/evaluations/types/evaluation.detail.types";
import { useEvaluationLock } from "@/app/contexts/local/evaluation-answering/EvaluationLockContext";
import { CompleteEvaluationsPaths } from "@/shared/constants/paths/evaluationPaths";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import CustomFeatureMessage from "@/shared/components/feedback/message/CustomFeatureMessage";
import images from "@/shared/utils/ui/images/images";
import { LuChartColumn, LuUndo2, LuUserX } from "react-icons/lu";
import Button from "@/shared/components/controls/toggle/button/Button";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import type { useSelfNoShow } from "@/features/evaluations/hooks/useSelfNoShow";
import PresentationRevisionBanner from "@/features/evaluations/pages/MakeEvaluationPage/components/PresentationRevisionBanner/PresentationRevisionBanner";

interface MakeEvaluationNoticesProps {
  bundle: EvaluationDetailBundle;
  // Fica no form: os dialogs dele não podem sumir junto com os avisos depois do envio.
  selfNoShow: ReturnType<typeof useSelfNoShow>;
}

// Avisos do topo da tela de avaliar (revisão, bloqueio, não compareceu, reaberta). Depois do envio, nenhum aparece.
const MakeEvaluationNotices: React.FC<MakeEvaluationNoticesProps> = ({
  bundle,
  selfNoShow,
}) => {
  const { evaluation } = bundle;
  const presentation = bundle.presentation ?? null;
  const { isLocked, lockReason, lockTitle, canRevise } = useEvaluationLock();

  // Antes de começar a responder é a hora de perceber a ausência do grupo: o aviso fica no topo. Depois, a opção
  // continua no menu do header (EvaluationManageMenu).
  const showNoShowPrompt =
    selfNoShow.canMark &&
    (evaluation.status === "available" || evaluation.status === "overdue");
  const showResults = evaluation.status === "completed" && !presentation;

  return (
    <>
      <PresentationRevisionBanner className={styles.banner} />
      {isLocked && lockReason && !canRevise && (
        <div className={styles.banner}>
          <InfoMessage
            dismissible={false}
            variant="warning"
            title={lockTitle ?? "Avaliação bloqueada"}
            description={lockReason}
            compact
            actions={
              (selfNoShow.canUndo || showResults) && (
                <>
                  {selfNoShow.canUndo && (
                    <Button
                      variant="outline"
                      scheme="warning"
                      size="sm"
                      leftIcon={LuUndo2}
                      loading={selfNoShow.isPending}
                      onClick={() => void selfNoShow.undoNoShow()}
                    >
                      O grupo chegou? Voltar a avaliar
                    </Button>
                  )}
                  {showResults && (
                    <ButtonLink
                      to={CompleteEvaluationsPaths.EVALUATION_RESULTS.replace(
                        ":evaluationId",
                        encodeURIComponent(evaluation.id),
                      )}
                      variant="outline"
                      scheme="warning"
                      size="sm"
                      leftIcon={LuChartColumn}
                    >
                      Ver resultados
                    </ButtonLink>
                  )}
                </>
              )
            }
          />
        </div>
      )}
      {showNoShowPrompt && (
        <div className={styles.banner}>
          <CustomFeatureMessage
            title="O grupo não compareceu?"
            description={`Se o grupo do projeto não veio apresentar, marque aqui: sua avaliação é encerrada e a organização é avisada. Dá para desfazer ${selfNoShow.undoWindow}.`}
            illustrationSrc={images.evaluation_images.illustrations.group_no_show_illustration}
            illustrationTint="var(--evaluation-theme-color, #dc2626)"
            dismissible
            cta={{
              label: "Marcar não compareceu",
              icon: LuUserX,
              scheme: "neutral",
              variant: "outline",
              disabled: selfNoShow.isPending,
              onClick: () => void selfNoShow.markNoShow(),
            }}
          />
        </div>
      )}
      {/* Reaberta pela organização: as respostas ficaram; a nota só volta a contar depois do novo envio. */}
      {!isLocked &&
        evaluation.reopenedAt &&
        evaluation.status === "in_progress" && (
          <div className={styles.banner}>
            <InfoMessage
              dismissible={false}
              variant="default"
              title="Avaliação reaberta pela organização"
              description={`Suas respostas foram mantidas — revise e envie de novo para a nota voltar a contar.${
                evaluation.reopenReason
                  ? ` Motivo: ${evaluation.reopenReason}`
                  : ""
              }`}
              compact
            />
          </div>
        )}
    </>
  );
};

export default MakeEvaluationNotices;
