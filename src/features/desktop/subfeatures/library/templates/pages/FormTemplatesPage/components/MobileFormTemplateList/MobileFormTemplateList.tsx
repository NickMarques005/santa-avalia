import React from "react";
import BaseList from "@/shared/components/display/list/BaseList";
import SkeletonCardList from "@/shared/components/feedback/skeleton/list/SkeletonCardList";
import styles from "./MobileFormTemplateList.module.scss";
import EmptyFormTemplateFallback from "@/features/desktop/subfeatures/library/templates/pages/FormTemplatesPage/components/EmptyFormTemplateFallback";
import { MobileFormTemplateListProps } from "./types";
import MobileFormTemplateListCard from "@/features/templates/components/MobileFormTemplateListCard";
import { manageFormTemplatesDropdownOptions } from "@/features/templates/constants/manageFormTemplatesDropdown.options";
import { canArchiveOrDeleteTemplate, canEditTemplate } from "@/features/templates/helpers/templatePermission.helper";

const MobileFormTemplateList: React.FC<MobileFormTemplateListProps> = ({
  formTemplates,
  onMenuAction,
  isLoading = false,
  currentUserId,
  isAdmin = false,
}) => {
  const getCardActions = (template: (typeof formTemplates)[number]) => {
    const canEdit = canEditTemplate(template, currentUserId, isAdmin);
    const canArchiveOrDelete = canArchiveOrDeleteTemplate(template, currentUserId, isAdmin);
    return manageFormTemplatesDropdownOptions.filter((option) => {
      if (option.value === "edit") return canEdit;
      if (option.value === "archive" || option.value === "delete") return canArchiveOrDelete;
      return true;
    });
  };

  return (
    <BaseList
      items={formTemplates}
      renderItem={(template) => (
        <MobileFormTemplateListCard
          key={template.id}
          formTemplate={template}
          onMenuAction={onMenuAction}
          actions={getCardActions(template)}
        />
      )}
      isEmpty={formTemplates.length === 0}
      containerClassName={styles.container}
      listClassName={styles.list}
      emptyComponent={<EmptyFormTemplateFallback />}
      initialLoading={isLoading}
      initialLoadingComponent={<SkeletonCardList cardHeight={"110px"} />}
      paginatedSkeletonCount={3}
    />
  );
};

export default MobileFormTemplateList;
