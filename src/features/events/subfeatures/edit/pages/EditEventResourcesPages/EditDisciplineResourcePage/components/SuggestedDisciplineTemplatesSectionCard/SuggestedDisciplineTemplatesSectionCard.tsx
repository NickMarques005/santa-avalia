import React from "react";
import { LuArrowRight, LuLayoutTemplate } from "react-icons/lu";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback/EmptyStateFallback";
import styles from "./SuggestedDisciplineTemplatesSectionCard.module.scss";
import { TemplateDiscipline } from "@/features/templates/types/template-discipline.types";
import DisciplineTemplateCard from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/components/DisciplineTemplateCard";
import { CompleteDesktopPaths } from "@/shared/constants/paths/app/desktop/desktopPaths";

const DISCIPLINE_TEMPLATES_ROUTE = `${CompleteDesktopPaths.LIBRARY_TEMPLATES}/disciplinas`;

interface SuggestedDisciplineTemplatesSectionCardProps {
  templates: TemplateDiscipline[];
  onAddTemplate?: (template: TemplateDiscipline) => void;
}

const MAX_VISIBLE_TEMPLATES = 4;

const SuggestedDisciplineTemplatesSectionCard: React.FC<
  SuggestedDisciplineTemplatesSectionCardProps
> = ({ templates, onAddTemplate }) => {
  const visibleTemplates = templates.slice(0, MAX_VISIBLE_TEMPLATES);
  const hasMore = templates.length > MAX_VISIBLE_TEMPLATES;

  return (
    <PageSectionCard title="Templates Sugeridos">
      <div className={styles.list}>
        {visibleTemplates.map((template) => (
          <DisciplineTemplateCard
            key={template.id}
            template={template}
            onAdd={onAddTemplate}
          />
        ))}

        {templates.length === 0 && (
          <EmptyStateFallback
            size="compact"
            icon={<LuLayoutTemplate aria-hidden="true" />}
            title="Nenhum template"
            description="Nenhum template disponível."
          />
        )}
      </div>

      {(hasMore || templates.length > 0) && (
        <ButtonLink
          to={DISCIPLINE_TEMPLATES_ROUTE}
          variant="outline"
          scheme="primary"
          rightIcon={LuArrowRight}
          className={styles.viewAllLink}
        >
          Ver todos os templates
        </ButtonLink>
      )}
    </PageSectionCard>
  );
};

export default SuggestedDisciplineTemplatesSectionCard;
