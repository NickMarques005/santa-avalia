import React, { useEffect, useState } from "react";
import BaseList from "@/shared/components/list/BaseList";
import SkeletonCardList from "@/shared/components/skeleton/list/SkeletonCardList";
import styles from "./MobileReportTemplatesList.module.scss";
import EmptyReportTemplateFallback from "@/features/desktop/sub-features/library/templates/pages/ReportTemplatesPage/components/fallback/EmptyReportTemplateFallback";
import MobileReportTemplateListCard from "../../cards/MobileReportTemplateListCard";
import { MobileReportTemplatesListProps } from "./types";
import { useReportTemplateOptionsMenu } from "../../../hooks/useReportTemplateOptionsMenu";

const MobileReportTemplatesList: React.FC<MobileReportTemplatesListProps> = ({ reportTemplates }) => {
  const { isMenuOpen, selectedId, handleToggleMenu } = useReportTemplateOptionsMenu();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(t);
  }, [reportTemplates]);

  return (
    <BaseList
      items={reportTemplates}
      renderItem={(template) => (
        <MobileReportTemplateListCard
          key={template.id}
          reportTemplate={template}
          isMenuOpen={isMenuOpen && selectedId === template.id}
          onToggleMenu={() => handleToggleMenu(template.id)}
        />
      )}
      isEmpty={reportTemplates.length === 0}
      containerClassName={styles.container}
      listClassName={styles.list}
      emptyComponent={<EmptyReportTemplateFallback />}
      initialLoading={isLoading}
      initialLoadingComponent={<SkeletonCardList  cardHeight={"110px"} />}
      paginatedSkeletonCount={3}
    />
  );
};

export default MobileReportTemplatesList;