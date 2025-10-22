import React, { useEffect, useState } from "react";
import BaseGrid from "@/shared/components/grid/BaseGrid";
import SkeletonCardGrid from "@/shared/components/skeleton/grid/SkeletonCardGrid";
import EmptyReportTemplateFallback from "../../fallback/EmptyReportTemplateFallback";
import styles from "./ReportTemplatesGrid.module.scss";
import ReportTemplateGridCard from "../../cards/ReportTemplateGridCard";
import { ReportTemplatesGridProps } from "./types";
import { useReportTemplateOptionsMenu } from "../../../hooks/useReportTemplateOptionsMenu";

const ReportTemplatesGrid: React.FC<ReportTemplatesGridProps> = ({ reportTemplates }) => {
  const [isLoading, setIsLoading] = useState(true);
  const { selectedId, isMenuOpen, handleToggleMenu } = useReportTemplateOptionsMenu();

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

export default ReportTemplatesGrid;