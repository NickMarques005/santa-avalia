import React from 'react';
import SelectDropdown from '@/shared/components/dropdown/SelectDropdown';
import SearchDynamicInputField from '@/shared/components/input/SearchDynamicInputField';
import styles from './CompletedEventsControls.module.scss';
import { CompletedEventsControlsProps } from './types';
import { completedEventFilterDropdownOptions } from '@/shared/constants/options/dropdown/event/completedEventFilterDropdown.options';
import { completedEventSorterDropdownOptions } from '@/shared/constants/options/dropdown/event/completedEventSorterDropdown.options';
import HorizontalScrollSlider from '@/shared/components/slider/HorizontalScrollSlider/component';

const CompletedEventsControls: React.FC<CompletedEventsControlsProps> = ({
  sortBy,
  onSortChange,
  filterBy,
  onFilterChange,
  searchQuery,
  onSearchChange,
}) => {
  return (
    <div className={styles.controls}>
      <div className={styles.filterSection}>
        <HorizontalScrollSlider>
          <div className={styles.filtersRow}>
            <SelectDropdown
              options={completedEventFilterDropdownOptions}
              selected={filterBy}
              onChange={onFilterChange}
              iconName="FaFilter"
              labelText="Filtrar por:"
              dropdownMaxWidth={200}
            />
            <SelectDropdown
              options={completedEventSorterDropdownOptions}
              selected={sortBy}
              onChange={onSortChange}
              iconName="FaArrowDownWideShort"
              labelText="Ordenar por:"
              dropdownMaxWidth={200}
            />
          </div>
        </HorizontalScrollSlider>
      </div>
      <div className={styles.searchWrapper}>
        <SearchDynamicInputField
          value={searchQuery}
          onChange={onSearchChange}
          placeholder="Buscar eventos concluídos..."
          variant="filled"
          inputSize="md"
          showClear={true}
        />
      </div>
    </div>
  );
};

export default CompletedEventsControls;