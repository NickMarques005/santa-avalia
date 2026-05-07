import React from "react";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { FaBellSlash } from "react-icons/fa6";
const EventActivitiesFallback: React.FC = () => {
  return <EmptyStateFallback title="Nenhuma atividade registrada" description="Ainda não há atividades associadas a este evento." icon={<FaBellSlash size={40} color="#999" />} size="medium" showCircularBackground={true} centered={true} />;
};
export default EventActivitiesFallback;