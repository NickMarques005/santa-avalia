import React from "react";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { LuClipboardX, LuSearchX } from "react-icons/lu";
import FormOverviewGridCard from "@/features/form/components/_cards/FormOverviewGridCard";
import useFormsPresence from "@/features/form-builder/services/useFormsPresence.api";
import type { FormOverviewItem } from "@/features/form/types/form.item.types";
import type { RenderViewType } from "@/shared/types/controls/view.types";
import type { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import FormsOverviewTable from "../FormsOverviewTable";
import type { FormsOverviewSelection } from "../FormsOverviewTableColumns";
import SelectableWrapper from "@/shared/components/controls/toggle/selectable/SelectableWrapper";

interface FormsOverviewRendererProps {
  view: RenderViewType;
  items: FormOverviewItem[];
  isLoading?: boolean;
  isFilterActive?: boolean;
  emptyDescription?: string;
  onOpen: (item: FormOverviewItem) => void;
  getActionsFor: (item: FormOverviewItem) => ActionDropdownOption[];
  onSelectAction: (value: string, item: FormOverviewItem) => void;
  loadMore?: () => void;
  hasMore?: boolean;
  isLoadingMore?: boolean;
  // Modo de seleção em lote (ex.: desarquivar vários) — ausente = sem checkbox
  selection?: FormsOverviewSelection;
}

// Alterna entre grade (BaseGrid + FormOverviewGridCard) e lista (MuiBaseTable
// via FormsOverviewTable) conforme o ToggleGroup de OverviewFormControls —
// mesmo `items`/ações, só muda a apresentação.
const FormsOverviewRenderer: React.FC<FormsOverviewRendererProps> = ({
  view,
  items,
  isLoading = false,
  isFilterActive = false,
  emptyDescription,
  onOpen,
  getActionsFor,
  onSelectAction,
  loadMore,
  hasMore = false,
  isLoadingMore = false,
  selection,
}) => {
  // Avatares de quem está editando agora — só a grade mostra (no cover do card).
  const presence = useFormsPresence(view === "list" ? [] : items.map((item) => item.id));

  if (view === "list") {
    return (
      <FormsOverviewTable
        items={items}
        isLoading={isLoading}
        isFilterActive={isFilterActive}
        emptyDescription={emptyDescription}
        onOpen={onOpen}
        getActionsFor={getActionsFor}
        onSelectAction={onSelectAction}
        hasMore={hasMore}
        isLoadingMore={isLoadingMore}
        loadMore={loadMore}
        selection={selection}
      />
    );
  }

  // `isLoading` cobre tanto a primeira carga (sem item nenhum ainda) quanto
  // um refetch em background (troca de filtro/aba com itens já na tela) —
  // precisa virar dois tratamentos visuais diferentes: skeleton cheio só
  // quando não há nada pra mostrar ainda, indicador leve de reload quando já
  // há itens (mesmo padrão de MyEventsGrid/VirtualizedGrid, ver BaseGrid).
  const initialLoading = isLoading && items.length === 0;
  const reloadLoading = isLoading && items.length > 0;

  return (
    <BaseGrid<FormOverviewItem>
      items={items}
      renderCard={(item) => {
        const card = (
          <FormOverviewGridCard
            item={item}
            presence={presence[item.id]}
            onOpen={onOpen}
            actions={getActionsFor(item)}
            onSelectAction={(value) => onSelectAction(value, item)}
          />
        );
        if (!selection) return card;

        const disabledReason = selection.getDisabledReason(item);
        return (
          <SelectableWrapper
            selected={selection.selectedIds.has(item.id)}
            onToggle={() => selection.onToggle(item.id)}
            ariaLabel={
              disabledReason ? `${item.title} não pode ser selecionado: ${disabledReason}` : `Selecionar ${item.title}`
            }
            disabled={!!disabledReason}
            disabledReason={disabledReason}
            alwaysVisible
          >
            {card}
          </SelectableWrapper>
        );
      }}
      isEmpty={items.length === 0}
      reloadLoading={reloadLoading}
      initialLoading={initialLoading}
      loadMore={loadMore}
      hasMore={hasMore}
      isLoadingMore={isLoadingMore}
      minCardWidth={280}
      gap={16}
      cardAspectRatio="auto"
      emptyComponent={
        <EmptyStateFallback
          icon={isFilterActive ? <LuSearchX /> : <LuClipboardX />}
          title="Nenhum formulário encontrado."
          description={
            isFilterActive
              ? "Tente ajustar os filtros ou limpar a busca."
              : emptyDescription ?? "Você ainda não criou nenhum formulário."
          }
          size="small"
          variant="minimal"
        />
      }
    />
  );
};

export default FormsOverviewRenderer;
