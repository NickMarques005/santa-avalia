import React, { useEffect, useState } from "react";
import BaseGrid from "@/shared/components/display/grid/BaseGrid";
import SkeletonCardGrid from "@/shared/components/feedback/skeleton/grid/SkeletonCardGrid";
import styles from "./ReportTemplateGrid.module.scss";
import { ReportTemplateGridProps } from "./types";
import { useReportTemplateOptionsMenu } from "../../hooks/useReportTemplateOptionsMenu";
import ReportTemplateGridCard from "../ReportTemplateGridCard";
import EmptyReportTemplateFallback from "../EmptyReportTemplateFallback";

const ReportTemplateGrid: React.FC<ReportTemplateGridProps> = ({
  reportTemplates,
}) => {
  const [isLoading, setIsLoading] = useState(true);
  const { selectedId, isMenuOpen, handleToggleMenu } =
    useReportTemplateOptionsMenu();

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 700);
    return () => clearTimeout(timer);
  }, [reportTemplates]);

  return (
    <BaseGrid
      items={reportTemplates}
      renderCard={(template) => (
        <ReportTemplateGridCard
          key={template.id}
          reportTemplate={template}
          className={styles.card}
          onToggleMenu={() => handleToggleMenu(template.id)}
          isMenuOpen={isMenuOpen && selectedId === template.id}
        />
      )}
      isEmpty={reportTemplates.length === 0}
      emptyComponent={<EmptyReportTemplateFallback />}
      initialLoading={isLoading}
      wrapperClassName={styles.wrapper}
      className={styles.grid}
      minCardWidth={320}
      gap={20}
      initialLoadingComponent={
        <SkeletonCardGrid
          gridGap={20}
          cardMinWidth={320}
          cardHeight="380px"
          gridClassName={styles.grid}
        />
      }
    />
  );
};

export default ReportTemplateGrid;
