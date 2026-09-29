import React from "react";
import styles from "./ExportRecentFormsView.module.scss";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import images from "@/shared/utils/ui/images/images";
import { useRecentFormsGrouping } from "@/features/form-builder/components/BuilderPanelsGroup/panels/BuilderFormSelectionFloatingPanel/hooks/useRecentFormsGrouping";
import FormSimpleItemCard from "@/features/form/components/_cards/FormSimpleItemCard";
import FormsSectionLabel from "@/features/form-builder/components/BuilderPanelsGroup/panels/BuilderFormSelectionFloatingPanel/components/views/RecentFormsView/components/FormsSectionLabel";
import CardSelectWrapper from "@/shared/components/controls/select/CardSelectWrapper";
import { useFormExportSelection } from "@/features/form-builder/contexts/FormExportSelectionContext/useFormExportSelection";
import BaseLoaderBox from "@/shared/components/feedback/loader/BaseLoaderBox";
import { useLoadMoreSentinel } from "@/shared/hooks/ui/scroll/useLoadMoreSentinel";

// Cópia fina de RecentFormsView (painel de importação), lendo o contexto de
// exportação em vez do de importação — reusa todas as peças de UI
// (FormsSectionLabel/CardSelectWrapper/FormSimpleItemCard/useRecentFormsGrouping).
const ExportRecentFormsView: React.FC = () => {
  const { state, actions } = useFormExportSelection();
  const {
    recentForms,
    selection,
    panel,
    isLoadingForms,
    hasMoreRecentForms,
    isLoadingMoreRecentForms,
  } = state;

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
              ? "Tente ajustar sua busca"
              : "Crie um formulário para poder exportá-lo"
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

export default ExportRecentFormsView;
