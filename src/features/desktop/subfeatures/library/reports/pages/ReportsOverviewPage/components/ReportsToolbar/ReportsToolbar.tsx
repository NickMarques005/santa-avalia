import React from "react";
import BaseToolbar from "@/shared/components/composition/toolbar/BaseToolbar";
import ToolbarRow from "@/shared/components/composition/toolbar/ToolbarRow";
import SearchButtonInputField from "@/shared/components/controls/input/SearchButtonInputField";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import type { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import styles from "./ReportsToolbar.module.scss";
import { TYPE_CONFIG } from "@/features/reports/constants/reportTypeConfig";
import type { ReportListSort, ReportType } from "@/features/reports/types/report.types";
import { FaFolderOpen, FaSort } from "react-icons/fa6";

export type ReportSortValue = ReportListSort;

export type ReportTypeFilter = "all" | ReportType;

interface ReportsToolbarProps {
  search: string;
  onSearch: () => void;
  onSearchChange: (v: string) => void;
  selectedType: ReportTypeFilter;
  onTypeChange: (value: ReportTypeFilter) => void;
  selectedSort: ReportSortValue;
  onSortChange: (value: ReportSortValue) => void;
}

// Só o que o backend ordena de verdade (GET /reports?sort=) — a lista é
// paginada, então ordenar só a página carregada no cliente daria resultado errado.
const sortOptions: SelectDropdownOption<ReportSortValue>[] = [
  { value: "date_desc", label: "Mais recentes" },
  { value: "date_asc", label: "Mais antigos" },
  { value: "name_asc", label: "Nome (A → Z)" },
  { value: "name_desc", label: "Nome (Z → A)" },
];

const typeOptions: SelectDropdownOption<ReportTypeFilter>[] = [
  { value: "all", label: "Todos" },
  ...(Object.keys(TYPE_CONFIG) as ReportType[]).map((type) => ({
    value: type,
    label: TYPE_CONFIG[type].label,
  })),
];

// Geração, agendamento e compartilhamento saem daqui de propósito: gerar exige
// um evento (a geração manual nasce na página de pós-evento — RDN Relatórios
// §5.2) e compartilhar é por relatório (menu do card). Aqui só se busca, filtra
// e ordena o que já foi salvo.
const ReportsToolbar: React.FC<ReportsToolbarProps> = ({
  search,
  onSearch,
  onSearchChange,
  selectedType,
  onTypeChange,
  selectedSort,
  onSortChange,
}) => {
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
      </ToolbarRow>

      <ToolbarRow>
        <SelectDropdown<ReportTypeFilter>
          icon={FaFolderOpen}
          options={typeOptions}
          selected={selectedType}
          onChange={onTypeChange}
          placeholder="Tipo de relatório"
          showHeader
          title="Tipo"
          titleIcon={FaFolderOpen}
        />

        <SelectDropdown<ReportSortValue>
          icon={FaSort}
          options={sortOptions}
          selected={selectedSort}
          onChange={onSortChange}
          placeholder="Ordenar por"
          showHeader
          title="Ordenar"
          titleIcon={FaSort}
        />
      </ToolbarRow>
    </BaseToolbar>
  );
};

export default ReportsToolbar;
