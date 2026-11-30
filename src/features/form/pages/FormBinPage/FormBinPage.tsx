import React from "react";
import { LuClock, LuRotateCcw, LuSearchX, LuTrash2 } from "react-icons/lu";
import ScreenFrame from "@/shared/components/composition/screen/ScreenFrame";
import ManageHeader from "@/shared/components/composition/header/ManageHeader";
import BaseList from "@/shared/components/display/list/BaseList";
import PageSkeleton from "@/shared/components/feedback/skeleton/page/PageSkeleton";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import Button from "@/shared/components/controls/toggle/button/Button";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";
import { textHighlight } from "@/shared/utils/string/textHighlight";
import type { FormBinItem, FormBinStats } from "@/features/form/types/formBin.types";
import { useFormBinBehavior } from "./hooks/useFormBinBehavior";
import { useFormBinActions } from "./hooks/useFormBinActions";
import FormBinControls from "./components/FormBinControls";
import FormBinCard from "./components/FormBinCard";
import styles from "./FormBinPage.module.scss";

interface FormBinPageProps {
  // Lixeira do evento; ausente = lixeira da biblioteca (forms individuais do usuário)
  eventId?: string | null;
  backTo: string;
  backLabel: string;
  // Cabeçalho próprio de quem embute a lixeira (ex.: recursos do evento, mais compacto); padrão = ManageHeader
  renderHeader?: (stats: FormBinStats | undefined) => React.ReactNode;
}

// Lixeira de formulários — mesmo desenho da lixeira de relatórios: cabeçalho com stats, controls, lista de cards
// com a faixa do prazo; excluir 1 pede o título digitado, lote/esvaziar só confirmam com a quantidade no botão.
const FormBinPage: React.FC<FormBinPageProps> = ({ eventId = null, backTo, backLabel, renderHeader }) => {
  const behavior = useFormBinBehavior(eventId);
  const { items, total, stats, filters, pagination, selection, mutations } = behavior;
  const actions = useFormBinActions({ mutations, selection });
  const { deletePanel, bulkDeletePanel, restoreAllPanel, emptyBinPanel } = actions;

  const deleteTargetTitle = deletePanel.payload?.title ?? "este formulário";
  const selectedCount = selection.selectedCount;
  // Total real da lixeira (stats), não só o do filtro: "esvaziar" apaga tudo.
  const emptyBinCount = stats?.count ?? total;
  const isEventScope = !!eventId;

  const content = behavior.isLoading ? (
    <PageSkeleton sections={[88, 48]} content="list" contentItems={4} contentCardHeight="112px" />
  ) : (
    <>
      {renderHeader ? (
        renderHeader(stats)
      ) : (
        <ManageHeader
          title="Lixeira de formulários"
          subtitle="Formulários movidos para a lixeira ficam aqui por 30 dias antes de serem excluídos de vez."
          icon={LuTrash2}
          accent="red"
          stats={[
            { key: "count", icon: LuTrash2, value: stats?.count ?? 0, label: "Na lixeira" },
            { key: "expiring", icon: LuClock, value: stats?.expiringSoonCount ?? 0, label: "Expiram em 7 dias", tone: "danger" },
          ]}
        />
      )}

      <div className={styles.contentBox}>
        <FormBinControls
          backTo={backTo}
          backLabel={backLabel}
          totalCount={total}
          filters={filters}
          selection={selection}
          onRestoreAll={restoreAllPanel.open}
          onEmptyBin={emptyBinPanel.open}
          onBulkRestore={() => void actions.handleBulkRestore()}
          onBulkDelete={bulkDeletePanel.open}
          isRestoreAllLoading={mutations.restoreAll.isPending}
          isEmptyBinLoading={mutations.emptyBin.isPending}
        />

        <BaseList<FormBinItem>
          items={items}
          renderItem={(item) => (
            <FormBinCard
              key={item.id}
              item={item}
              selectionMode={selection.selectionMode}
              isSelected={selection.selectedIds.has(item.id)}
              isPending={actions.pendingIds.has(item.id)}
              onToggleSelect={selection.toggleSelect}
              onRestore={(target) => void actions.handleRestore(target)}
              onPermanentDelete={deletePanel.open}
            />
          )}
          gap={12}
          initialLoading={behavior.isFetching && items.length === 0}
          skeletonCardHeight="112px"
          isEmpty={items.length === 0}
          emptyComponent={
            filters.isFilterActive ? (
              <EmptyStateFallback
                icon={<LuSearchX size={28} aria-hidden="true" />}
                title="Nenhum formulário encontrado"
                description="Nenhum formulário da lixeira corresponde à busca."
                size="small"
                centered
                cta={
                  <Button variant="outline" scheme="neutral" size="sm" onClick={filters.resetFilters}>
                    Limpar busca
                  </Button>
                }
              />
            ) : (
              <EmptyStateFallback
                icon={<LuTrash2 size={28} aria-hidden="true" />}
                title="A lixeira está vazia"
                description="Formulários movidos para a lixeira ficam aqui por 30 dias antes de serem excluídos de vez."
                size="small"
                centered
              />
            )
          }
          usePagination
          currentPage={pagination.currentPage}
          totalPages={pagination.totalPages}
          onPageChange={pagination.onPageChange}
          containerClassName={styles.list}
        />
      </div>
    </>
  );

  return (
    <>
      {isEventScope ? (
        // Dentro dos recursos do evento: sem o padding/largura próprios de página
        <div className={styles.embeddedContainer}>{content}</div>
      ) : (
        <ScreenFrame withBody={false}>
          <div className={styles.binContainer}>{content}</div>
        </ScreenFrame>
      )}

      <ConfirmationFloatingPanel
        isOpen={restoreAllPanel.isOpen}
        onClose={restoreAllPanel.close}
        onConfirm={actions.handleConfirmRestoreAll}
        isLoading={mutations.restoreAll.isPending}
        title="Restaurar todos os formulários"
        description="Restaurar todos os formulários da lixeira? Eles voltam como rascunho e sem vínculos com projetos."
        confirmText="Restaurar todos"
        cancelText="Cancelar"
        icon={LuRotateCcw}
        iconSize={32}
      />

      <ConfirmationFloatingPanel
        isOpen={deletePanel.isOpen}
        onClose={deletePanel.close}
        onConfirm={actions.handleConfirmPermanentDelete}
        isLoading={mutations.permanentDelete.isPending}
        title="Excluir definitivamente"
        description={textHighlight(
          `Excluir "${deleteTargetTitle}" definitivamente? Perguntas, imagens, vídeos e o histórico de versões serão apagados e essa ação não pode ser desfeita.`,
          [deleteTargetTitle],
        )}
        confirmText="Excluir definitivamente"
        cancelText="Cancelar"
        danger
        icon={LuTrash2}
        iconSize={32}
        requireValidation
        validationValue={deleteTargetTitle}
        validationInputTitle={`Digite "${deleteTargetTitle}" para confirmar`}
      />

      <ConfirmationFloatingPanel
        isOpen={bulkDeletePanel.isOpen}
        onClose={bulkDeletePanel.close}
        onConfirm={actions.handleConfirmBulkDelete}
        isLoading={mutations.permanentDeleteMany.isPending}
        title="Excluir formulários selecionados"
        description={textHighlight(
          `Excluir definitivamente ${selectedCount} ${selectedCount === 1 ? "formulário selecionado" : "formulários selecionados"}? Essa ação não pode ser desfeita.`,
          [String(selectedCount)],
        )}
        confirmText={`Excluir ${selectedCount === 1 ? "1 formulário" : `${selectedCount} formulários`}`}
        cancelText="Cancelar"
        danger
        icon={LuTrash2}
        iconSize={32}
      />

      <ConfirmationFloatingPanel
        isOpen={emptyBinPanel.isOpen}
        onClose={emptyBinPanel.close}
        onConfirm={actions.handleConfirmEmptyBin}
        isLoading={mutations.emptyBin.isPending}
        title="Esvaziar lixeira"
        description={textHighlight(
          `Excluir definitivamente todos os ${emptyBinCount} formulários da lixeira${filters.isFilterActive ? " — não só os do filtro atual" : ""}? Essa ação não pode ser desfeita.`,
          [`todos os ${emptyBinCount}`],
        )}
        confirmText={`Excluir ${emptyBinCount === 1 ? "1 formulário" : `${emptyBinCount} formulários`}`}
        cancelText="Cancelar"
        danger
        icon={LuTrash2}
        iconSize={32}
      />
    </>
  );
};

export default FormBinPage;
