import React from "react";
import InfoMessage from "@/shared/components/feedback/message/InfoMessage";
import { ScaleScoringInfoProps } from "./types";

const ScaleScoringInfo: React.FC<ScaleScoringInfoProps> = ({
  questionType,
  className,
}) => {
  const message =
    questionType === "linear_scale"
      ? "Pontos calculados proporcionalmente à posição selecionada na escala."
      : "Pontos calculados proporcionalmente ao número de estrelas/ícones selecionados.";

  return (
    <div className={className}>
      <InfoMessage
        description={message}
        variant="default"
        compact={true}
        hasIcon={true}
        className="theme-info-message"
      />
    </div>
  );
};

export default ScaleScoringInfo;
