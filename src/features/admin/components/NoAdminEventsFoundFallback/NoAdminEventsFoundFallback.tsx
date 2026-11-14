import React from "react";
import { LuCalendarX2, LuSearchX, LuTrash2 } from "react-icons/lu";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import Button from "@/shared/components/controls/toggle/button/Button";
import type { AdminEventCardMode } from "../_cards/adminEventCard.types";

interface NoAdminEventsFoundFallbackProps {
  mode: AdminEventCardMode;
  isFilterActive?: boolean;
  onClearFilters?: () => void;
}

const COPY: Record<AdminEventCardMode, { title: string; description: string }> = {
  manage: {
    title: "Nenhum evento na plataforma",
    description: "Os eventos criados pelos usuários aparecem aqui.",
  },
  bin: {
    title: "A lixeira está vazia",
    description: "Eventos movidos para a lixeira ficam aqui até serem restaurados ou excluídos permanentemente.",
  },
};

const NoAdminEventsFoundFallback: React.FC<NoAdminEventsFoundFallbackProps> = ({
  mode,
  isFilterActive = false,
  onClearFilters,
}) => {
  if (isFilterActive) {
    return (
      <EmptyStateFallback
        icon={<LuSearchX size={28} aria-hidden="true" />}
        title="Nenhum evento encontrado"
        description={
          mode === "bin"
            ? "Nenhum evento da lixeira corresponde à busca."
            : "Nenhum evento corresponde à busca ou aos filtros aplicados."
        }
        size="small"
        centered
        cta={
          onClearFilters ? (
            <Button variant="outline" scheme="admin" size="sm" onClick={onClearFilters}>
              {mode === "bin" ? "Limpar busca" : "Limpar filtros"}
            </Button>
          ) : undefined
        }
      />
    );
  }

  const Icon = mode === "bin" ? LuTrash2 : LuCalendarX2;
  return (
    <EmptyStateFallback
      icon={<Icon size={28} aria-hidden="true" />}
      title={COPY[mode].title}
      description={COPY[mode].description}
      size="small"
      centered
    />
  );
};

export default NoAdminEventsFoundFallback;
