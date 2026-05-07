// InitialEvaluationControls.tsx
import React, { useMemo, useState } from "react";
import clsx from "clsx";
import styles from "./InitialEvaluationControls.module.scss";
import EvaluationStatusFilter from "../EvaluationStatusFilter";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import { InitialEvaluationControlsProps } from "./types";
import { appEvaluationSorterDropdownOptions } from "@/shared/constants/options/dropdown/evaluation/appEvaluationSorterDropdown.options";
import { evaluationPeriodOptions } from "@/shared/constants/options/filter/evaluation/EvaluationPeriodFilter.options";
import HorizontalScrollSlider from "@/shared/components/media/slider/HorizontalScrollSlider/HorizontalScrollSlider";
import { FaSort, FaRegClock } from "react-icons/fa6";

const InitialEvaluationControls: React.FC<InitialEvaluationControlsProps> = ({
  filterOptions,
  selectedFilter,
  setSelectedFilter,
  className = "",
  controls,
}) => {
  const {
    sortValue,
    setSortValue,
    periodValue,
    setPeriodValue,
    search,
    setSearch,
  } = controls ?? {};

  const [internalSort, setInternalSort] = useState<string>(
    appEvaluationSorterDropdownOptions[0].value,
  );
  const [internalPeriod, setInternalPeriod] = useState<string>(
    evaluationPeriodOptions[0].value,
  );

  const [internalSearch, setInternalSearch] = useState<string>("");
  const effectiveSort = sortValue ?? internalSort;
  const effectivePeriod = periodValue ?? internalPeriod;
  const effectiveSearch = search ?? internalSearch;

  const handleSortChange = (v: string) => {
    if (setSortValue) setSortValue(v);
    else setInternalSort(v);
  };
  const handlePeriodChange = (v: string) => {
    if (setPeriodValue) setPeriodValue(v);
    else setInternalPeriod(v);
  };

  const handleSearchChange = (v: string) => {
    if (setSearch) setSearch(v);
    else setInternalSearch(v);
  };

  const sorterOptions = useMemo(() => appEvaluationSorterDropdownOptions, []);
  const periodOptions = useMemo(() => evaluationPeriodOptions, []);

  return (
    <div className={clsx(styles.controlsSection, className)}>
      <div className={styles.controlsRow}>
        <HorizontalScrollSlider>
          <div className={styles.rowLeft}>
            <SelectDropdown
              options={sorterOptions}
              selected={effectiveSort}
              onChange={(v) => handleSortChange(String(v))}
              placeholder="Ordenar por"
              icon={FaSort}
              labelText="Ordenar por"
            />

            <SelectDropdown
              options={periodOptions}
              selected={effectivePeriod}
              onChange={(v) => handlePeriodChange(String(v))}
              placeholder="Período"
              icon={FaRegClock}
              labelText="Período"
            />
          </div>
        </HorizontalScrollSlider>
        <div className={styles.rowRight}>
          <SearchDynamicInputField
            value={effectiveSearch}
            onChange={(v) => handleSearchChange(String(v))}
            placeholder="Buscar avaliações..."
            variant="outlined"
            inputSize="md"
            showClear
            className={styles.searchInput}
          />
        </div>
      </div>

      <div className={styles.controlsWrapper}>
        <div className={styles.filterSection}>
          <EvaluationStatusFilter
            options={filterOptions}
            selected={selectedFilter}
            onSelect={setSelectedFilter}
          />
        </div>
      </div>
    </div>
  );
};

export default InitialEvaluationControls;
