import { useCallback, useState } from "react";
import styles from "./ReportTemplatesPage.module.scss";
import { TemplateSortType } from "@/shared/constants/options/dropdown/templates/templateSortDropdown.options";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { mockTemplateReports } from "@/shared/mocks/templateReportsMockData";
import ReportTemplatesToolbar from "./components/ReportTemplatesToolbar";
import MobileReportTemplateList from "./components/MobileReportTemplatesList";
import ReportTemplateGrid from "./components/ReportTemplatesGrid";

const ReportTemplatesPage = () => {
  const { isTabletDown } = useResponsive();
  const [selectedSort, setSelectedSort] =
    useState<TemplateSortType>("createdAt");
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
