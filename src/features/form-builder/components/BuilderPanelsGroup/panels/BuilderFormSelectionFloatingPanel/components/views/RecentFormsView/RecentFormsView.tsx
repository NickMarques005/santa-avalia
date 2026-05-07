import React from "react";
import styles from "./RecentFormsView.module.scss";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import images from "@/shared/utils/ui/images/images";
import { useFormsSearch } from "../../../hooks/useFormsSearch";
import { useRecentFormsGrouping } from "../../../hooks/useRecentFormsGrouping";
import FormSimpleItemCard from "@/shared/components/display/card/form/FormSimpleItemCard";
import FormsSectionLabel from "./components/FormsSectionLabel";
import CardSelectWrapper from "@/shared/components/controls/select/CardSelectWrapper";
import { useBuilderFormSelection } from "@/features/form-builder/contexts/BuilderFormSelectionContext/useBuilderFormSelection";
import BaseLoaderBox from "@/shared/components/feedback/loader/BaseLoaderBox";

const RecentFormsView: React.FC = () => {
  const { state } = useBuilderFormSelection();
  const { recentForms, selection, panel, isLoadingForms } = state;

  const groupedForms = useRecentFormsGrouping(recentForms);
  const filteredGroups = useFormsSearch(groupedForms, panel.searchQuery);

  const isEmpty = filteredGroups.length === 0;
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
      {filteredGroups.map((group) => (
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
    </div>
  );
};

export default RecentFormsView;