import React from "react";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { FiTrash2 } from "react-icons/fi";
import { FaFilter } from "react-icons/fa6";
import { NoBinUsersFoundFallbackProps } from "./types";

const NoBinUsersFoundFallback: React.FC<NoBinUsersFoundFallbackProps> = ({
  className,
  isFilterActive = false,
}) => {
  if (isFilterActive) {
    return (
      <EmptyStateFallback
        className={className}
        icon={<FaFilter size={24} aria-hidden />}
        title="Nenhum resultado encontrado"
        description="Nenhum usuário na lixeira corresponde à busca aplicada."
        size="medium"
        variant="default"
        centered={true}
      />
    );
  }

  return (
    <EmptyStateFallback
      className={className}
      icon={<FiTrash2 size={28} aria-hidden />}
      title="Lixeira vazia"
      description="Nenhum usuário na lixeira — nada para restaurar ou remover."
      size="medium"
      variant="default"
      centered={true}
    />
  );
};

export default NoBinUsersFoundFallback;