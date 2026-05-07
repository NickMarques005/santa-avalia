import React, { useEffect, useState } from "react";
import BaseList from "@/shared/components/display/list/BaseList";
import SkeletonCardList from "@/shared/components/feedback/skeleton/list/SkeletonCardList";
import styles from "./MobileReportTemplateList.module.scss";
import { MobileReportTemplateListProps } from "./types";
import { useReportTemplateOptionsMenu } from "../../hooks/useReportTemplateOptionsMenu";
import MobileReportTemplateListCard from "../MobileReportTemplateListCard";
import EmptyReportTemplateFallback from "../EmptyReportTemplateFallback";

const MobileReportTemplateList: React.FC<MobileReportTemplateListProps> = ({
  reportTemplates,
}) => {
  const { isMenuOpen, selectedId, handleToggleMenu } =
    useReportTemplateOptionsMenu();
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
      initialLoadingComponent={<SkeletonCardList cardHeight={"110px"} />}
      paginatedSkeletonCount={3}
    />
  );
};

export default MobileReportTemplateList;
