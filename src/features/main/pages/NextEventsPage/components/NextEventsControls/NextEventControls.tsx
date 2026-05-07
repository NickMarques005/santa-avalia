import React from 'react';
import SelectDropdown from '@/shared/components/overlay/dropdown/SelectDropdown';
import styles from './NextEventsControls.module.scss';
import { NextEventsControlsProps } from './types';
import { nextEventFilterDropdownOptions } from '@/shared/constants/options/dropdown/event/nextEventFilterDropdown.options';
import { nextEventSorterDropdownOptions } from '@/shared/constants/options/dropdown/event/nextEventSorterDropdown.options';
import { FaFilter, FaArrowDownWideShort } from "react-icons/fa6";
const NextEventsControls: React.FC<NextEventsControlsProps> = ({
  sortBy,
  onSortChange,
  filterBy,
  onFilterChange
}) => {
  return <div className={styles.controls}>
        <SelectDropdown options={nextEventFilterDropdownOptions} selected={filterBy} onChange={onFilterChange} iconNode={<FaFilter color="currentColor" />} labelText="Filtrar por:" dropdownMaxWidth={200} />
        <SelectDropdown options={nextEventSorterDropdownOptions} selected={sortBy} onChange={onSortChange} iconNode={<FaArrowDownWideShort color="currentColor" />} labelText="Ordenar por:" dropdownMaxWidth={200} />
    </div>;
};
export default NextEventsControls;