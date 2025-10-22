import React from "react";
import styles from "./TemplateSection.module.scss";
import SecondaryButton from "@/shared/components/toggle/button/SecondaryButton";
import { TemplateSectionProps } from "./types";
import FormSection from "@/shared/components/form/FormSection";
import FormActions from "@/shared/components/form/FormActions";
import TemplatePillsList from "./components/TemplatePillsList";
import { useSelectTemplateDisciplineBehavior } from "../../hooks/useSelectTemplateDisciplinesBehavior";

const TemplateSection: React.FC<TemplateSectionProps> = ({ 
    templates = [], 
    existingNames = [], 
    onAddTemplates,
    initialLoading,
    reloadLoading,
    paginatedLoading,
    loadMore,
    hasMore,
    isLoadingMore,
}) => {
    const {
        selectionMode,
        selectedIds,
        toggleSelect,
        selectedList,
        commitSelection,
        toggleSelectionMode,
        disabledMap
    } = useSelectTemplateDisciplineBehavior({
        templates,
        existingNames,
        onAddTemplates,
    });

    return (
        <FormSection
            title={"Templates de disciplinas"}
            description={
                "Selecione modelos prontos de disciplinas para acelerar a criação da sua estrutura."
            }
        >
            <FormActions>
                <SecondaryButton
                    text={selectionMode ? "Cancelar seleção" : "Adicionar templates"}
                    variant="outlined"
                    onClick={toggleSelectionMode}
                />
            </FormActions>

            <TemplatePillsList
                templates={templates}
                selectionMode={selectionMode}
                selectedMap={selectedIds}
                onToggleSelect={toggleSelect}
                disabledMap={disabledMap}
                initialLoading={initialLoading}
                reloadLoading={reloadLoading}
                paginatedLoading={paginatedLoading}
                loadMore={loadMore}
                hasMore={hasMore}
                isLoadingMore={isLoadingMore}
            />

            <div className={styles.footer}>
                <SecondaryButton
                    text="Adicionar"
                    disabled={selectedList.length === 0}
                    onClick={commitSelection}
                    iconLeftName="FaPlus"
                />
            </div>
        </FormSection>
    );
};

export default TemplateSection;