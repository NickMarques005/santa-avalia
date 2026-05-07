import React from "react";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { LuFolderX } from "react-icons/lu";

const EventProjectsFallback: React.FC = () => {
  return (
    <EmptyStateFallback
      title="Nenhum projeto vinculado"
      description="Ainda não há projetos associados a este evento."
      icon={<LuFolderX size={40} color="#999" />}
      size="medium"
      showCircularBackground={true}
      centered={true}
    />
  );
};

export default EventProjectsFallback;
