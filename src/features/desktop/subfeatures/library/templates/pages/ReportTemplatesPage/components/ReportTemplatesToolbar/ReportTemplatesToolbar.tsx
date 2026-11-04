import React from "react";
import BaseToolbar from "@/shared/components/composition/toolbar/BaseToolbar";
import ToolbarRow from "@/shared/components/composition/toolbar/ToolbarRow";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import FilterSheet, {
  FilterSheetSection,
  FilterSheetSelect,
  FilterSheetTrigger,
} from "@/shared/components/composition/control/FilterSheet";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useSimpleToggle } from "@/shared/hooks/toggle/useSimpleToggle";
import TemplateFilterOwnershipGroup from "@/features/templates/components/TemplateFilterOwnershipGroup";
import { templateSortDropdownOptions } from "@/features/templates/constants/templateSortDropdown.options";
import {
  reportFormatFilterOptions,
  reportTypeFilterOptions,
  withAllLabel,
} from "@/features/reports/constants/reportListControls.constants";
import { MdSort } from "react-icons/md";
import styles from "./ReportTemplatesToolbar.module.scss";
import { ReportTemplatesToolbarProps } from "./types";

const ReportTemplatesToolbar: React.FC<ReportTemplatesToolbarProps> = ({
  sort,
  ownership,
  reportType,
  format,
  activeFilterCount,
  onResetFilters,
}) => {
  const { isMobileLargeDown } = useResponsive();
  const filterSheet = useSimpleToggle(false);

  const ownershipGroup = (
    <TemplateFilterOwnershipGroup options={ownership.options} selected={ownership.selected} onChange={ownership.onChange} />
  );

  if (isMobileLargeDown) {
    return (
      <BaseToolbar>
        <ToolbarRow spacingContent wrap>
          {ownershipGroup}
          <FilterSheetTrigger onOpen={filterSheet.open} activeCount={activeFilterCount} />
        </ToolbarRow>

        <FilterSheet
          subject="Templates de relatório"
          open={filterSheet.isOpen}
          onClose={filterSheet.close}
          onReset={onResetFilters}
          resetDisabled={activeFilterCount === 0}
        >
          <FilterSheetSection title="Tipo">
            <FilterSheetSelect options={withAllLabel(reportTypeFilterOptions)} selected={reportType.selected} onChange={reportType.onChange} />
          </FilterSheetSection>
          <FilterSheetSection title="Formato">
            <FilterSheetSelect options={withAllLabel(reportFormatFilterOptions)} selected={format.selected} onChange={format.onChange} />
          </FilterSheetSection>
          <FilterSheetSection title="Ordenar por">
            <FilterSheetSelect options={templateSortDropdownOptions} selected={sort.selected} onChange={sort.onChange} />
          </FilterSheetSection>
        </FilterSheet>
      </BaseToolbar>
    );
  }

  return (
    <BaseToolbar>
      <ToolbarRow spacingContent wrap>
        <div className={styles.actionGroup}>{ownershipGroup}</div>

        <div className={styles.actionGroup}>
          <SelectDropdown
            options={reportTypeFilterOptions}
            selected={reportType.selected}
            onChange={reportType.onChange}
            placeholder="Tipo"
          />
          <SelectDropdown
            options={reportFormatFilterOptions}
            selected={format.selected}
            onChange={format.onChange}
            placeholder="Formato"
          />
          <SelectDropdown
            options={templateSortDropdownOptions}
            selected={sort.selected}
            onChange={sort.onChange}
            placeholder="Ordenar"
            icon={MdSort}
          />
        </div>
      </ToolbarRow>
    </BaseToolbar>
  );
};

export default ReportTemplatesToolbar;
