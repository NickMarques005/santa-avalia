import React from "react";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { FaRegSquareCheck } from "react-icons/fa6";
const CompletedEventsFallback: React.FC = () => {
  return <EmptyStateFallback title="Nenhum evento concluído encontrado" description="Não encontramos eventos concluídos com os filtros aplicados." icon={<FaRegSquareCheck size={40} color="#999" />} size="medium" showCircularBackground={true} centered={true} />;
};
export default CompletedEventsFallback;