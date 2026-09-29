import { useCallback, useState } from "react";
import styles from "./ReportTemplatesPage.module.scss";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { mockTemplateReports } from "@/shared/mocks/templateReportsMockData";
import { LegacyTemplateSortType } from "@/features/templates/types/template-mock-sort.types";
import ReportTemplatesToolbar from "./components/ReportTemplatesToolbar";
import MobileReportTemplateList from "./components/MobileReportTemplatesList";
import ReportTemplateGrid from "./components/ReportTemplatesGrid";

const ReportTemplatesPage = () => {
  const { isTabletDown } = useResponsive();
  const [selectedSort, setSelectedSort] =
    useState<LegacyTemplateSortType>("createdAt");
  const reportTemplates = mockTemplateReports;

  const onCreateTemplate = useCallback(() => {
    console.log("Criar template de relatório");
  }, []);

  const onManageAction = useCallback((value: string) => {
    console.log("Gerenciar report templates:", value);
  }, []);

  return (
    <div className={styles.reportTemplatesView}>
      <ReportTemplatesToolbar
        sort={{
          selected: selectedSort,
          onChange: setSelectedSort,
        }}
        actions={{
          onCreateTemplate,
          onManageAction,
        }}
      />
      <>
        {isTabletDown ? (
          <MobileReportTemplateList reportTemplates={reportTemplates} />
        ) : (
          <ReportTemplateGrid reportTemplates={reportTemplates} />
        )}
      </>
    </div>
  );
};

export default ReportTemplatesPage;
