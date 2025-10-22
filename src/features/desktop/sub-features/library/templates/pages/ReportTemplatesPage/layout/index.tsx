import { useCallback, useState } from "react";
import styles from "./ReportTemplatesLayout.module.scss";
import { TemplateSortType } from "@/shared/constants/options/dropdown/templates/templateSortDropdown.options";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { mockTemplateReports } from "@/shared/mocks/templateReportsMockData";
import ReportTemplatesToolbar from "../components/toolbar/ReportTemplatesToolbar";
import MobileReportTemplatesList from "../components/list/MobileReportTemplatesList";
import ReportTemplatesGrid from "../components/grid/ReportTemplatesGrid";

const ReportTemplatesLayout = () => {
  const { isTabletDown } = useResponsive();
  const [selectedSort, setSelectedSort] = useState<TemplateSortType>("createdAt");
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
          onChange: setSelectedSort
        }}
        actions={{
          onCreateTemplate,
          onManageAction
        }}
      />
      <>
      {
        isTabletDown ? 
        <MobileReportTemplatesList reportTemplates={reportTemplates} /> :
        <ReportTemplatesGrid reportTemplates={reportTemplates}/>
      }
      </>
    </div>
  );
};

export default ReportTemplatesLayout;