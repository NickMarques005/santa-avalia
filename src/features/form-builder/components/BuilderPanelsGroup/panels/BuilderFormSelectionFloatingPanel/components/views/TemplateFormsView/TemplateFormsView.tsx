import React, { useMemo } from "react";
// Mesmo layout da aba Recente (grade de cards selecionáveis), sem o agrupamento por período.
import styles from "../RecentFormsView/RecentFormsView.module.scss";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import images from "@/shared/utils/ui/images/images";
import FormSimpleItemCard from "@/features/form/components/_cards/FormSimpleItemCard";
import CardSelectWrapper from "@/shared/components/controls/select/CardSelectWrapper";
import BaseLoaderBox from "@/shared/components/feedback/loader/BaseLoaderBox";
import { useLoadMoreSentinel } from "@/shared/hooks/ui/scroll/useLoadMoreSentinel";
import { useBuilderFormSelection } from "@/features/form-builder/contexts/BuilderFormSelectionContext/useBuilderFormSelection";
import useDebouncedValue from "@/shared/hooks/time/delay/useDebounceValue";
import { useInfiniteRequestQuery } from "@/resources/api/useInfiniteRequestQuery";
import { fetchPagination } from "@/resources/api/FetchPagination";
import { TEMPLATE_FORM_ENDPOINTS } from "@/shared/constants/url/server/endpoints";
import { mapFormTemplateToEditFormTemplateItem } from "@/features/templates/helpers/mapFormTemplateToEditFormTemplateItem.helper";
import type { FormTemplate } from "@/features/templates/types/template-form.types";

const PAGE_SIZE = 20;

const TemplateFormsView: React.FC = () => {
  const { state } = useBuilderFormSelection();
  const { selection, panel } = state;
  const search = useDebouncedValue(panel.searchQuery.trim(), 300);

  const query = useInfiniteRequestQuery<FormTemplate>({
    queryKey: ["template-forms", "import", search],
    fetchPage: (page) =>
      fetchPagination<FormTemplate>({
        endpoint: TEMPLATE_FORM_ENDPOINTS.LIST,
        query: { page, limit: PAGE_SIZE, sort: "mostUsed", search: search || undefined },
      }),
  });
  const templates = useMemo(
    () => (query.data?.pages ?? []).flatMap((page) => page.data).map(mapFormTemplateToEditFormTemplateItem),
    [query.data],
  );

  const sentinelRef = useLoadMoreSentinel(!!query.hasNextPage, () => {
    if (!query.isFetchingNextPage) query.fetchNextPage();
  });

  if (query.isLoading) {
    return (
      <div className={styles.loadingState}>
        <BaseLoaderBox showLabel={false} color={"#999"} labelFontSize={14} size={36} />
      </div>
    );
  }

  if (templates.length === 0) {
    return (
      <div className={styles.emptyState}>
        <EmptyStateFallback
          title={search ? "Nenhum template encontrado" : "Nenhum template disponível"}
          description={search ? "Tente buscar por outro nome." : "Templates criados ou compartilhados com você aparecem aqui."}
          illustrationSrc={images.state_images.illustrations.large_not_found}
          illustrationAlt="Sem resultados"
          size="small"
        />
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.grid}>
        {templates.map((template) => (
          <CardSelectWrapper
            key={template.id}
            id={template.id}
            isSelected={selection.isSelected(template.id)}
            onToggle={(id) => selection.toggleForm(id, "template")}
            accentColor="red"
            checkboxPosition="top-right"
            ariaLabel={`Selecionar ${template.title}`}
          >
            <FormSimpleItemCard
              id={template.id}
              title={template.title}
              formSnapshotUrl={template.formSnapshotUrl}
              questionsCount={template.fieldCount}
              isTemplate
            />
          </CardSelectWrapper>
        ))}
      </div>

      {query.hasNextPage && (
        <div ref={sentinelRef} className={styles.loadMoreSentinel}>
          {query.isFetchingNextPage && (
            <BaseLoaderBox showLabel={false} color={"#999"} labelFontSize={14} size={24} />
          )}
        </div>
      )}
    </div>
  );
};

export default TemplateFormsView;
