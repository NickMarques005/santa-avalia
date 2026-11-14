import React from "react";
import { LuCalendarPlus, LuUserPlus } from "react-icons/lu";
import { TbCalendarOff } from "react-icons/tb";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import Button from "@/shared/components/controls/toggle/button/Button";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import ContentSection from "@/shared/components/composition/section/ContentSection";
import BaseList from "@/shared/components/display/list/BaseList";
import ResourceToolbar from "@/shared/components/composition/toolbar/ResourceToolbar";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import type { AppUser } from "@/features/user/types/user.types";
import type { AddableEventItem } from "@/features/events/types/event.addable.types";
import AddableEventOptionCard from "./components/AddableEventOptionCard";
import { useAddUserToEventBehavior } from "./hooks/useAddUserToEventBehavior";
import styles from "./AddUserToEventFloatingPanel.module.scss";

interface AddUserToEventFloatingPanelProps {
  /** Usuário a adicionar/convidar; `null` mantém o painel fechado. */
  user: AppUser | null;
  onClose: () => void;
}

// Rótulo do botão conforme o que será feito: só adições, só convites ou os dois.
const submitLabel = (items: AddableEventItem[]) => {
  const count = items.length || "";
  if (items.length > 0 && items.every((e) => e.mode === "direct")) return `Adicionar ${count}`.trim();
  if (items.length > 0 && items.every((e) => e.mode === "invite")) return `Convidar ${count}`.trim();
  return `Confirmar ${count}`.trim();
};

const AddUserToEventFloatingPanel: React.FC<AddUserToEventFloatingPanelProps> = ({
  user,
  onClose,
}) => {
  const {
    search,
    setSearch,
    page,
    setPage,
    results,
    totalPages,
    isLoading,
    isError,
    errorMessage,
    selectedIds,
    selectedItems,
    toggle,
    reset,
    submit,
    isSubmitting,
  } = useAddUserToEventBehavior({ user, onDone: onClose });

  const handleClose = () => {
    reset();
    onClose();
  };

  const emptyTitle = isError
    ? "Não foi possível carregar os eventos"
    : search
      ? "Nenhum evento encontrado"
      : "Nenhum evento disponível";
  const emptyDescription = isError
    ? (errorMessage ?? "Tente novamente em instantes.")
    : search
      ? "Tente ajustar o termo de busca."
      : "Você não gerencia eventos abertos que aceitem novos membros.";

  return (
    <BaseFloatingPanel
      isOpen={!!user}
      onClose={handleClose}
      height="100%"
      size="md"
      overflow="hidden"
    >
      <div className={styles.container}>
        <FloatingPanelHeader
          title="Adicionar a evento"
          subtitle={
            user
              ? `Escolha os eventos para ${user.name}. Onde a adição direta está desligada, a pessoa recebe um convite.`
              : undefined
          }
          icon={LuCalendarPlus}
          onClose={handleClose}
        />

        <FloatingPanelContent>
          <CustomWrapper fullHeight={false}>
            <ContentSection title="Seus eventos">
              <ResourceToolbar
                searchValue={search}
                onSearchChange={setSearch}
                searchPlaceholder="Buscar evento pelo nome..."
              />

              <BaseList
                items={results}
                renderItem={(event: AddableEventItem) => (
                  <AddableEventOptionCard
                    key={event.id}
                    event={event}
                    selected={selectedIds.has(event.id)}
                    onToggle={toggle}
                  />
                )}
                initialLoading={isLoading && results.length === 0}
                isEmpty={results.length === 0 && !isLoading}
                emptyComponent={
                  <EmptyStateFallback
                    title={emptyTitle}
                    description={emptyDescription}
                    icon={<TbCalendarOff size={32} color="#cbd5e1" />}
                    size="small"
                    showCircularBackground
                    centered
                  />
                }
                usePagination
                currentPage={page}
                totalPages={totalPages}
                onPageChange={setPage}
                paginationSize="sm"
                gap={6}
              />
            </ContentSection>
          </CustomWrapper>
        </FloatingPanelContent>

        <FloatingPanelFooter>
          <Button type="button" scheme="neutral" variant="outline" onClick={handleClose}>
            Cancelar
          </Button>
          <Button
            leftIcon={LuUserPlus}
            onClick={submit}
            disabled={selectedItems.length === 0}
            loading={isSubmitting}
          >
            {submitLabel(selectedItems)}
          </Button>
        </FloatingPanelFooter>
      </div>
    </BaseFloatingPanel>
  );
};

export default AddUserToEventFloatingPanel;
