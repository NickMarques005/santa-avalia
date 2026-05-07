import React from "react";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { FaCalendarCheck } from "react-icons/fa6";
const NextEventsFallback: React.FC = () => {
  return <EmptyStateFallback title="Nenhum evento encontrado" description="Oops! Parece que ainda não há eventos agendados." icon={<FaCalendarCheck size={40} color="#999" />} size="medium" showCircularBackground={true} centered={true} />;
};
export default NextEventsFallback;