// src/features/desktop/sub-features/library/reports/components/toolbar/ReportsToolbar.tsx
import React, { useState } from "react";
import BaseToolbar from "@/shared/components/toolbar/BaseToolbar";
import ToolbarRow from "@/shared/components/toolbar/ToolbarRow";
import SearchButtonInputField from "@/shared/components/input/SearchButtonInputField";
import SelectDropdown from "@/shared/components/dropdown/SelectDropdown";
import styles from "./ReportsToolbar.module.scss";
import SimpleGenerateReportButton from "../../common/SimpleGenerateReportButton";
import ScheduleShareButton from "../../common/ScheduleShareButton";
import SimpleExportReportButton from "../../common/SimpleExportReportButton";

export type ReportSortValue = "date_desc" | "date_asc" | "name_asc" | "name_desc" | "relevance";
export type ReportTypeFilter = "all" | "quarterly" | "monthly" | "custom";

interface ReportsToolbarProps {
  search: string;
  onSearch: () => void;
  onSearchChange: (v: string) => void;
}

const sortOptions = [
  { value: "date_desc", label: "Mais recentes" },
  { value: "date_asc", label: "Mais antigos" },
  { value: "name_asc", label: "Nome (A → Z)" },
  { value: "name_desc", label: "Nome (Z → A)" },
  { value: "relevance", label: "Relevância" },
];

const typeOptions = [
  { value: "all", label: "Todos" },
  { value: "quarterly", label: "Trimestrais" },
  { value: "monthly", label: "Mensais" },
  { value: "custom", label: "Personalizados" },
];

const ReportsToolbar: React.FC<ReportsToolbarProps> = ({ search, onSearch, onSearchChange }) => {
  const [selectedSort, setSelectedSort] = useState<ReportSortValue>("date_desc");
  const [selectedType, setSelectedType] = useState<ReportTypeFilter>("all");

  return (
    <BaseToolbar>
      <ToolbarRow spacingContent>
        <div className={styles.searchWrapper}>
          <SearchButtonInputField
            placeholder="Buscar relatórios..."
            onSearch={onSearch}
            value={search}
            onChange={onSearchChange}
          />
        </div>

        <div className={styles.actionGroup}>
          <SimpleGenerateReportButton onClick={() => { /* abrir modal builder */ }} />
          <ScheduleShareButton onClick={() => { /* abrir modal agendar/compartilhar */ }} />
          <SimpleExportReportButton onClick={() => { /* disparar export */ }} />
        </div>
      </ToolbarRow>

      <ToolbarRow>
        <SelectDropdown<ReportTypeFilter>
          iconName="FaFolderOpen"
          options={typeOptions}
          selected={selectedType}
          onChange={setSelectedType}
          placeholder="Tipo de relatório"
          showHeader
          title="Tipo"
          titleIconName="FaFolderOpen"
        />

        <SelectDropdown<ReportSortValue>
          iconName="FaSort"
          options={sortOptions}
          selected={selectedSort}
          onChange={setSelectedSort}
          placeholder="Ordenar por"
          showHeader
          title="Ordenar"
          titleIconName="FaSort"
        />
      </ToolbarRow>
    </BaseToolbar>
  );
};

export default ReportsToolbar;