import React from "react";
import { LuPencilLine, LuX } from "react-icons/lu";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import Button from "@/shared/components/controls/toggle/button/Button";
import { useEvaluationLock } from "@/app/contexts/local/evaluation-answering/EvaluationLockContext";

interface PresentationRevisionBannerProps {
  className?: string;
}

/**
 * Tela de avaliar da APRESENTAÇÃO ("revisar após enviar"): oferece revisar a avaliação enviada e, durante a revisão,
 * deixa claro que nada é salvo até o novo envio. Só aparece quando o bundle libera a revisão — o evento nunca chega aqui.
 */
const PresentationRevisionBanner: React.FC<PresentationRevisionBannerProps> = ({ className }) => {
  const { canRevise, isRevising, startRevision, cancelRevision } = useEvaluationLock();
  if (!canRevise) return null;

  return (
    <div className={className}>
      {/* O botão fica dentro da própria mensagem (actions), sem ocupar uma linha só para ele. */}
      {isRevising ? (
        <InfoMessage
          dismissible={false}
          variant="default"
          title="Revisando a avaliação"
          description="As alterações só valem quando você enviar de novo. Até lá, a nota enviada continua valendo — se cancelar, nada muda."
          compact
          actions={
            <Button variant="outline" scheme="neutral" size="sm" leftIcon={LuX} onClick={cancelRevision}>
              Cancelar revisão
            </Button>
          }
        />
      ) : (
        <InfoMessage
          dismissible={false}
          variant="success"
          title="Avaliação enviada"
          description="Você pode revisar e reenviar até a apresentação encerrar."
          compact
          actions={
            <Button variant="outline" scheme="success" size="sm" leftIcon={LuPencilLine} onClick={startRevision}>
              Revisar avaliação
            </Button>
          }
        />
      )}
    </div>
  );
};

export default PresentationRevisionBanner;
