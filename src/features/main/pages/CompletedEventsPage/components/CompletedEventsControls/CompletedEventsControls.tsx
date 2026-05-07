import React from 'react';
import SelectDropdown from '@/shared/components/overlay/dropdown/SelectDropdown';
import SearchDynamicInputField from '@/shared/components/controls/input/SearchDynamicInputField';
import styles from './CompletedEventsControls.module.scss';
import { CompletedEventsControlsProps } from './types';
import { completedEventFilterDropdownOptions } from '@/shared/constants/options/dropdown/event/completedEventFilterDropdown.options';
import { completedEventSorterDropdownOptions } from '@/shared/constants/options/dropdown/event/completedEventSorterDropdown.options';
import HorizontalScrollSlider from '@/shared/components/media/slider/HorizontalScrollSlider/HorizontalScrollSlider';
import { FaFilter, FaArrowDownWideShort } from "react-icons/fa6";
const CompletedEventsControls: React.FC<CompletedEventsControlsProps> = ({
  sortBy,
  onSortChange,
  filterBy,
  onFilterChange,
  searchQuery,
  onSearchChange
}) => {
  return <div className={styles.controls}>
      <div className={styles.filterSection}>
        <HorizontalScrollSlider>
          <div className={styles.filtersRow}>
            <SelectDropdown options={completedEventFilterDropdownOptions} selected={filterBy} onChange={onFilterChange} iconNode={<FaFilter color="currentColor" />} labelText="Filtrar por:" dropdownMaxWidth={200} />
            <SelectDropdown options={completedEventSorterDropdownOptions} selected={sortBy} onChange={onSortChange} iconNode={<FaArrowDownWideShort color="currentColor" />} labelText="Ordenar por:" dropdownMaxWidth={200} />
          </div>
        </HorizontalScrollSlider>
      </div>
      <div className={styles.searchWrapper}>
        <SearchDynamicInputField value={searchQuery} onChange={onSearchChange} placeholder="Buscar eventos concluídos..." variant="filled" inputSize="md" showClear={true} />
      </div>
    </div>;
};
export default CompletedEventsControls;