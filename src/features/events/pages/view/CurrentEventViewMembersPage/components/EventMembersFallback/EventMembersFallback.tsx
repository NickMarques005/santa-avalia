import React from "react";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { LuUsers } from "react-icons/lu";

const EventMembersFallback: React.FC = () => {
  return (
    <EmptyStateFallback
      size="medium"
      title="Nenhum membro"
      description="Este evento ainda não possui participantes."
      icon={<LuUsers size={40} color="#999" />}
      showCircularBackground={true}
      centered={true}
    />
  );
};
export default EventMembersFallback;
