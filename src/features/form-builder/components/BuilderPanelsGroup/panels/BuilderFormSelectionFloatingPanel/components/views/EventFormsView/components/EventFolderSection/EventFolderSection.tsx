import React, { useCallback, useEffect, useState } from "react";
import styles from "../../EventFormsView.module.scss";
import BuilderEventFolderCard from "../BuilderEventFolderCard";
import FormSimpleItemCard from "@/features/form/components/_cards/FormSimpleItemCard";
import CardSelectWrapper from "@/shared/components/controls/select/CardSelectWrapper";
import Button from "@/shared/components/controls/toggle/button/Button";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import { FaRegFileAlt } from "react-icons/fa";
import useListEventForms from "@/features/form/services/useListEventForms.api";
import { BuilderEventFolder } from "@/features/form-builder/types/form-builder-import.types";
import { ImportableFormItem } from "@/features/form/types/form.item.types";
import { FormSelectionState } from "@/features/form-builder/contexts/BuilderFormSelectionContext/types";

const FULL_LIST_PAGE_LIMIT = 20;

interface EventFolderSectionProps {
  event: BuilderEventFolder;
  isExpanded: boolean;
  onToggle: () => void;
  selection: FormSelectionState;
  /** Form atualmente aberto no Form Builder — o preview do evento já vem sem ele (ver forms/importable-events), mas o endpoint de lista completa (useListEventForms) é genérico e não filtra, então o corte aqui é client-side. */
  excludeFormId?: string | null;
}

// Cada evento chega com um preview (top N mais recentes, ver
// forms/importable-events) + formsCount total. Enquanto o preview cobrir
// tudo, só ele é exibido; ao clicar "carregar mais formulários", a seção
// troca para o endpoint já existente de paginação por evento
// (useListEventForms) e passa a acumular páginas localmente.
const EventFolderSection: React.FC<EventFolderSectionProps> = ({
  event,
  isExpanded,
  onToggle,
  selection,
  excludeFormId,
}) => {
  const [page, setPage] = useState(1);
  const [fullList, setFullList] = useState<ImportableFormItem[] | null>(null);
  const showingFullList = fullList !== null;
  const hasMorePreview = event.forms.length < event.formsCount;

  const { data, isFetching } = useListEventForms({
    eventId: event.eventId,
    page,
    limit: FULL_LIST_PAGE_LIMIT,
    enabled: isExpanded && showingFullList,
  });

  useEffect(() => {
    if (!data) return;
    const mapped: ImportableFormItem[] = data.data
      .filter((form) => form.id !== excludeFormId)
      .map((form) => ({
        id: form.id,
        title: form.title,
        formSnapshotUrl: form.formSnapshotUrl,
        type: form.type,
        createdAt: form.createdAt,
        updatedAt: form.updatedAt,
        questionsCount: form.fieldCount,
      }));
    setFullList((prev) => (page === 1 ? mapped : [...(prev ?? []), ...mapped]));
  }, [data, page, excludeFormId]);

  const handleLoadMore = useCallback(() => {
    if (!showingFullList) {
      // Primeiro clique: ativa o modo "lista completa" (dispara a página 1
      // via useListEventForms, que substitui o preview embutido).
      setFullList([]);
      return;
    }
    if (data?.hasMore) setPage((p) => p + 1);
  }, [showingFullList, data?.hasMore]);

  const formsToRender = showingFullList ? (fullList ?? []) : event.forms;
  const canLoadMore = showingFullList ? !!data?.hasMore : hasMorePreview;

  return (
    <div className={styles.eventSection}>
      <BuilderEventFolderCard
        eventId={event.eventId}
        eventName={event.eventName}
        eventImage={event.eventImage}
        formsCount={event.formsCount}
        isExpanded={isExpanded}
        onToggle={onToggle}
      />

      {isExpanded && formsToRender.length === 0 && !canLoadMore && !isFetching && (
        <EmptyStateFallback
          icon={<FaRegFileAlt />}
          title="Não há formulários neste evento."
          size="small"
          variant="minimal"
        />
      )}

      {isExpanded && (formsToRender.length > 0 || canLoadMore) && (
        <div className={styles.formsGrid}>
          {formsToRender.map((form) => (
            <CardSelectWrapper
              key={form.id}
              id={form.id}
              isSelected={selection.isSelected(form.id)}
              onToggle={selection.toggleForm}
              accentColor="red"
              checkboxPosition="top-right"
              ariaLabel={`Selecionar ${form.title}`}
            >
              <FormSimpleItemCard
                id={form.id}
                title={form.title}
                formSnapshotUrl={form.formSnapshotUrl}
                questionsCount={form.questionsCount}
              />
            </CardSelectWrapper>
          ))}

          {canLoadMore && (
            <div className={styles.loadMoreFormsWrap}>
              <Button
                scheme="neutral"
                onClick={handleLoadMore}
                disabled={isFetching}
              >
                Carregar mais formulários
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default EventFolderSection;
