import React from "react";
import styles from "./AllEventsControls.module.scss";
import { AllEventsControlsProps } from "./types";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import { TabOption } from "@/shared/types/components/tab.types";
import {
  EventSortType,
  PublicEventStatusFilter,
} from "@/features/events/types/event-controls.types";
import BaseTabsBar from "@/shared/components/navigation/tab/BaseTabsBar";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField/SearchDynamicInputField";
import HorizontalScrollSlider from "@/shared/components/media/slider/HorizontalScrollSlider";
import { FaArrowDownWideShort } from "react-icons/fa6";
import {
  LuCalendarDays,
  LuCirclePlay,
  LuLayers,
  LuSquareCheckBig,
} from "react-icons/lu";

const STATUS_TABS: TabOption<PublicEventStatusFilter>[] = [
  {
    label: "Todos",
    value: "all",
    icon: LuLayers,
  },
  {
    label: "Em andamento",
    value: "in_progress",
    icon: LuCirclePlay,
  },
  {
    label: "Próximos",
    value: "upcoming",
    icon: LuCalendarDays,
  },
  {
    label: "Concluídos",
    value: "completed",
    icon: LuSquareCheckBig,
  },
];

// `eventDate` = em andamento → próximos (o mais perto primeiro) → encerrados; `dateAsc/dateDesc` são cronológicas puras.
const SORT_OPTIONS = [
  {
    label: "Mais próximos",
    value: "eventDate" as EventSortType,
  },
  {
    label: "Mais recentes",
    value: "dateDesc" as EventSortType,
  },
  {
    label: "Mais antigos",
    value: "dateAsc" as EventSortType,
  },
  {
    label: "Nome: A → Z",
    value: "nameAsc" as EventSortType,
  },
  {
    label: "Nome: Z → A",
    value: "nameDesc" as EventSortType,
  },
  {
    label: "Mais membros",
    value: "members" as EventSortType,
  },
];

const AllEventsControls: React.FC<AllEventsControlsProps> = ({
  statusFilter,
  onStatusChange,
  sortBy,
  onSortChange,
  searchQuery,
  onSearchChange,
}) => {
  return (
    <div className={styles.controls}>
      <div className={styles.searchRow}>
        <div className={styles.searchWrapper}>
          <SearchDynamicInputField
            value={searchQuery}
            onChange={onSearchChange}
            placeholder="Buscar por nome ou local..."
            variant="filled"
            inputSize="md"
          />
        </div>

        <div className={styles.sortWrapper}>
          <SelectDropdown
            options={SORT_OPTIONS}
            selected={sortBy}
            onChange={onSortChange}
            icon={FaArrowDownWideShort}
            labelText="Ordenar:"
            dropdownMaxWidth={220}
          />
        </div>
      </div>

      <div className={styles.tabsRow}>
        <HorizontalScrollSlider buttonVariant={"ghost"}>
          <BaseTabsBar
            tabs={STATUS_TABS}
            activeTab={statusFilter}
            onTabChange={onStatusChange}
            variant="subtle"
          />
        </HorizontalScrollSlider>
      </div>
    </div>
  );
};
export default AllEventsControls;
