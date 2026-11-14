import React from "react";
import { TbUsers } from "react-icons/tb";
import { PiSelectionBold } from "react-icons/pi";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import BaseList from "@/shared/components/display/list/BaseList";
import Button from "@/shared/components/controls/toggle/button/Button";
import ResourceToolbar from "@/shared/components/composition/toolbar/ResourceToolbar";
import SearchMemberOptionCard from "@/features/user/components/_cards/SearchMemberOptionCard";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import type { AppUser } from "@/features/user/types/user.types";
import { SearchMembersSectionProps } from "./types";

const SearchMembersSection: React.FC<SearchMembersSectionProps> = ({
  search,
  onSearchChange,
  results,
  isSearching,
  selectedIds,
  onToggleSelect,
  page,
  totalPages,
  onPageChange,
  selectionMode,
  onEnterSelectionMode,
  onCancelSelection,
  onConfirmSelection,
  pickedIds,
  onTogglePick,
  pickedCount,
}) => {
  return (
    <ContentSection title="Buscar usuários">
      <ResourceToolbar
        searchValue={search}
        onSearchChange={onSearchChange}
        searchPlaceholder="Buscar por nome, email ou usuário..."
        rightControls={
          selectionMode ? (
            <>
              <Button
                type="button"
                variant="outline"
                scheme="neutral"
                size="md"
                onClick={onCancelSelection}
              >
                Cancelar
              </Button>
              <Button
                type="button"
                variant="filled"
                scheme="primary"
                size="md"
                disabled={pickedCount === 0}
                onClick={onConfirmSelection}
              >
                {`Adicionar (${pickedCount})`}
              </Button>
            </>
          ) : (
            <Button
              type="button"
              variant="outline"
              scheme="neutral"
              size="md"
              leftIcon={PiSelectionBold}
              onClick={onEnterSelectionMode}
            >
              Selecionar
            </Button>
          )
        }
      />

      <BaseList
        items={results}
        renderItem={(user: AppUser) => (
          <SearchMemberOptionCard
            key={user.id}
            user={user}
            onAdd={selectionMode ? onTogglePick : onToggleSelect}
            excluded={selectedIds.has(user.id)}
            selectionMode={selectionMode}
            selected={selectionMode ? pickedIds.has(user.id) : selectedIds.has(user.id)}
          />
        )}
        initialLoading={isSearching && results.length === 0}
        isEmpty={results.length === 0 && !isSearching}
        emptyComponent={
          <EmptyStateFallback
            title={search ? "Nenhum usuário encontrado" : "Busque por um usuário"}
            description={
              search ? "Tente ajustar o termo de busca." : "Digite um nome, email ou usuário para começar."
            }
            icon={<TbUsers size={32} color="#cbd5e1" />}
            size="small"
            showCircularBackground
            centered
          />
        }
        usePagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={onPageChange}
        paginationSize="sm"
        gap={4}
      />
    </ContentSection>
  );
};

export default SearchMembersSection;
