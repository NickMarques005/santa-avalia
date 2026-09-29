import React from "react";
import styles from "./RecentFormsView.module.scss";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import images from "@/shared/utils/ui/images/images";
import { useRecentFormsGrouping } from "../../../hooks/useRecentFormsGrouping";
import FormSimpleItemCard from "@/features/form/components/_cards/FormSimpleItemCard";
import FormsSectionLabel from "./components/FormsSectionLabel";
import CardSelectWrapper from "@/shared/components/controls/select/CardSelectWrapper";
import { useBuilderFormSelection } from "@/features/form-builder/contexts/BuilderFormSelectionContext/useBuilderFormSelection";
import BaseLoaderBox from "@/shared/components/feedback/loader/BaseLoaderBox";
import { useLoadMoreSentinel } from "@/shared/hooks/ui/scroll/useLoadMoreSentinel";

const RecentFormsView: React.FC = () => {
  const { state, actions } = useBuilderFormSelection();
  const {
    recentForms,
    selection,
    panel,
    isLoadingForms,
    hasMoreRecentForms,
    isLoadingMoreRecentForms,
  } = state;

  // Busca agora é server-side (ver BuilderFormSelectionProvider) — o
  // agrupamento por período continua client-side, só sobre o que já foi
  // carregado até aqui, o que é suficiente/barato mesmo com paginação real.
  const groupedForms = useRecentFormsGrouping(recentForms);

  const sentinelRef = useLoadMoreSentinel(
    hasMoreRecentForms,
    actions.fetchNextRecentFormsPage,
  );

  const isEmpty = groupedForms.length === 0;
  const hasSearchQuery = panel.searchQuery.length > 0;

  if (isLoadingForms) {
    return (
      <div className={styles.loadingState}>
        <BaseLoaderBox
          showLabel={false}
          color={"#999"}
          labelFontSize={14}
          size={36}
        />
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div className={styles.emptyState}>
        <EmptyStateFallback
          title={hasSearchQuery ? "Nenhum resultado encontrado" : "Nenhum formulário recente"}
          description={
            hasSearchQuery
              ? "Tente ajustar sua busca ou criar um novo formulário"
              : "Crie seu primeiro formulário para começar"
          }
          illustrationSrc={images.state_images.illustrations.large_not_found}
          illustrationAlt="Sem resultados"
          size="small"
        />
      </div>
    );
  }

  return (
    <div className={styles.container}>
      {groupedForms.map((group) => (
        <div key={group.group} className={styles.section}>
          <FormsSectionLabel label={group.label} count={group.forms.length} />

          <div className={styles.grid}>
            {group.forms.map((form) => (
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
          </div>
        </div>
      ))}

      {hasMoreRecentForms && (
        <div ref={sentinelRef} className={styles.loadMoreSentinel}>
          {isLoadingMoreRecentForms && (
            <BaseLoaderBox
              showLabel={false}
              color={"#999"}
              labelFontSize={14}
              size={24}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default RecentFormsView;
