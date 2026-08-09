import React from "react";
import { LuArrowRight } from "react-icons/lu";
import PageSectionCard from "@/shared/components/composition/section/PageSectionCard";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import styles from "./SuggestedDisciplineTemplatesSectionCard.module.scss";
import { TemplateDiscipline } from "@/features/templates/types/template-discipline.types";
import DisciplineTemplateCard from "@/features/disciplines/components/_cards/DisciplineTemplateCard";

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
          <p className={styles.emptyText}>Nenhum template disponível.</p>
        )}
      </div>

      {(hasMore || templates.length > 0) && (
        <ButtonLink
          href="#"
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
