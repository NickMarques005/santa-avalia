import React from 'react';
import SelectDropdown from '@/shared/components/dropdown/SelectDropdown';
import styles from './NextEventsControls.module.scss';
import { NextEventsControlsProps } from './types';
import { nextEventFilterDropdownOptions } from '@/shared/constants/options/dropdown/event/nextEventFilterDropdown.options';
import { nextEventSorterDropdownOptions } from '@/shared/constants/options/dropdown/event/nextEventSorterDropdown.options';

const NextEventsControls: React.FC<NextEventsControlsProps> = ({
  sortBy,
  onSortChange,
  filterBy,
  onFilterChange,
}) => {
  return (
    <div className={styles.controls}>
        <SelectDropdown
          options={nextEventFilterDropdownOptions}
          selected={filterBy}
          onChange={onFilterChange}
          iconName="FaFilter"
          labelText="Filtrar por:"
          dropdownMaxWidth={200}
        />
        <SelectDropdown
          options={nextEventSorterDropdownOptions}
          selected={sortBy}
          onChange={onSortChange}
          iconName="FaArrowDownWideShort"
          labelText="Ordenar por:"
          dropdownMaxWidth={200}
        />
    </div>
  );
};

export default NextEventsControls;