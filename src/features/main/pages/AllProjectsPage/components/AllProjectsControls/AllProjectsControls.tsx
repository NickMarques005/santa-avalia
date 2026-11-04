import React, { useEffect, useMemo, useState } from "react";
import styles from "./AllProjectsControls.module.scss";
import { AllProjectsControlsProps } from "./types";
import { ProjectSortType } from "@/features/projects/types/project-controls.types";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField/SearchDynamicInputField";
import ComboBox from "@/shared/components/overlay/dropdown/ComboBox/ComboBox";
import { usePublicEventOptions } from "@/features/events/services/public";
import useDebouncedValue from "@/shared/hooks/time/delay/useDebounceValue";
import ActiveFilterPills from "@/shared/components/filter/ActiveFilterPills";
import { FaArrowDownWideShort } from "react-icons/fa6";
import { LuBookOpen } from "react-icons/lu";

// "Maior/Menor nota" ficam de fora: a ordenação por nota só existe dentro de UM evento com resultados publicados
// (aba Projetos do evento) — na lista geral revelaria a posição de projetos de eventos que ainda não divulgaram.
const SORT_OPTIONS: {
  label: string;
  value: ProjectSortType;
}[] = [
  {
    label: "Mais recente",
    value: "dateDesc",
  },
  {
    label: "Mais antigo",
    value: "dateAsc",
  },
  {
    label: "Nome: A → Z",
    value: "nameAsc",
  },
  {
    label: "Nome: Z → A",
    value: "nameDesc",
  },
];

const EVENT_OPTIONS_LIMIT = 20;

const AllProjectsControls: React.FC<AllProjectsControlsProps> = ({
  sortBy,
  onSortChange,
  searchQuery,
  onSearchChange,
  selectedEventSlugs,
  onEventFilterChange,
  disciplineLabel,
  onDisciplineClear,
}) => {
  const [eventSearch, setEventSearch] = useState("");
  const debouncedEventSearch = useDebouncedValue(eventSearch, 300);
  const { data, isPending, isFetching } = usePublicEventOptions({
    search: debouncedEventSearch,
    limit: EVENT_OPTIONS_LIMIT,
  });

  // Nomes já vistos: um evento selecionado continua com rótulo mesmo depois que uma busca nova o tira da lista.
  const [knownLabels, setKnownLabels] = useState<Record<string, string>>({});
  useEffect(() => {
    const items = data?.data;
    if (!items || items.length === 0) return;
    setKnownLabels((previous) => {
      const next = { ...previous };
      let changed = false;
      for (const item of items) {
        if (next[item.slug] !== item.name) {
          next[item.slug] = item.name;
          changed = true;
        }
      }
      return changed ? next : previous;
    });
  }, [data]);

  const options = useMemo(
    () =>
      (data?.data ?? []).map((event) => ({
        label: event.name,
        value: event.slug,
      })),
    [data],
  );
  const selectedLabels = useMemo(
    () =>
      selectedEventSlugs
        .map((slug) => knownLabels[slug])
        .filter((label): label is string => !!label),
    [selectedEventSlugs, knownLabels],
  );

  const activeFilters = disciplineLabel
    ? [
        {
          id: "discipline",
          label: `Disciplina: ${disciplineLabel}`,
          icon: <LuBookOpen size={14} />,
          onCancel: onDisciplineClear,
        },
      ]
    : [];

  return (
    <div className={styles.controls}>
      <div className={styles.searchRow}>
        <div className={styles.searchWrapper}>
          <SearchDynamicInputField
            value={searchQuery}
            onChange={onSearchChange}
            placeholder="Buscar por nome, descrição ou evento..."
            variant="filled"
            inputSize="md"
          />
        </div>

        <div className={styles.filtersWrapper}>
          {/* Filtro por evento — ComboBox multi-select com busca remota */}
          <ComboBox
            options={options}
            placeholder="Filtrar por evento..."
            initialSelected={selectedEventSlugs}
            selectedLabels={
              selectedLabels.length === selectedEventSlugs.length
                ? selectedLabels
                : undefined
            }
            allowMultiple
            onChange={onEventFilterChange}
            onSearch={setEventSearch}
            isLoading={isPending || (isFetching && options.length === 0)}
            loadingLabel="Carregando eventos..."
            totalOptionsCount={data?.total}
            dropdownMaxHeight={260}
            style={{
              minWidth: 200,
            }}
          />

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

      <ActiveFilterPills filters={activeFilters} />
    </div>
  );
};

export default AllProjectsControls;
