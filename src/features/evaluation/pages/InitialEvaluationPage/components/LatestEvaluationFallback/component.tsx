import React from "react";
import EmptyStateFallback from "@/shared/components/fallback/EmptyStateFallback";
import BaseIcon from "@/shared/components/icon/BaseIcon";

interface LatestEvaluationFallbackProps {
  filterType: string;
}

const LatestEvaluationFallback: React.FC<LatestEvaluationFallbackProps> = ({ filterType }) => {
  const getEmptyMessage = () => {
    switch (filterType) {
      case "available":
        return {
          title: "Nenhuma avaliação disponível",
          description: "Não há avaliações disponíveis para iniciar no momento.",
        };
      case "in_progress":
        return {
          title: "Nenhuma avaliação em progresso",
          description: "Você não possui avaliações em andamento.",
        };
      case "paused":
        return {
          title: "Nenhuma avaliação pausada",
          description: "Não há avaliações pausadas.",
        };
      case "completed":
        return {
          title: "Nenhuma avaliação concluída",
          description: "Você ainda não concluiu nenhuma avaliação.",
        };
      case "not_evaluated":
        return {
          title: "Nenhuma avaliação pendente",
          description: "Não há avaliações não realizadas.",
        };
      default:
        return {
          title: "Nenhuma avaliação encontrada",
          description: "Ainda não há avaliações. Quando houver eventos disponíveis, suas avaliações aparecerão aqui.",
        };
    }
  };

  const message = getEmptyMessage();

  return (
    <EmptyStateFallback
      title={message.title}
      description={message.description}
      icon={<BaseIcon name="LuClipboardX" size={40} color="#999" ariaLabel="Ícone avaliações" />}
      size="medium"
      showCircularBackground={true}
      centered={true}
    />
  );
};

export default LatestEvaluationFallback;