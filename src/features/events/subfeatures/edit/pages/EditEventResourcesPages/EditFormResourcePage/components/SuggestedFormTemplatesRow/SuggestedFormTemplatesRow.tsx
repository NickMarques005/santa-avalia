import React from "react";
import { EditFormTemplateItem } from "@/features/templates/types/template-form.types";
import styles from "./SuggestedFormTemplatesRow.module.scss";
import { useTemplateCardColors } from "@/features/templates/hooks/useTemplateCardColors";
import GenericHorizontalCardSlider from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/components/GenericHorizontalCardSlider";
import SuggestedFormTemplateCard from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/components/SuggestedFormTemplateCard";
import LibraryTemplateCard from "@/features/events/subfeatures/edit/pages/EditEventResourcesPages/components/LibraryTemplateCard";

interface SuggestedFormTemplatesRowProps {
  templates: EditFormTemplateItem[];
  totalLibraryCount?: number;
  onSelectTemplate?: (template: EditFormTemplateItem) => void;
  onViewLibrary?: () => void;
}

const SuggestedFormTemplatesRow: React.FC<SuggestedFormTemplatesRowProps> = ({
  templates,
  totalLibraryCount,
  onSelectTemplate,
  onViewLibrary,
}) => {
  const colors = useTemplateCardColors(templates.length);

  if (templates.length === 0) return null;

  return (
    <div className={styles.wrap}>
      <h3 className={styles.title}>Templates Sugeridos</h3>

      <GenericHorizontalCardSlider
        items={templates}
        getKey={(template) => template.id}
        itemMinWidth={280}
        gap={16}
        renderItem={(template, index) => (
          <SuggestedFormTemplateCard
            template={template}
            color={colors[index]}
            onSelect={onSelectTemplate}
          />
        )}
        trailingSlot={
          <LibraryTemplateCard
            count={totalLibraryCount}
            onClick={onViewLibrary}
          />
        }
      />
    </div>
  );
};

export default SuggestedFormTemplatesRow;
