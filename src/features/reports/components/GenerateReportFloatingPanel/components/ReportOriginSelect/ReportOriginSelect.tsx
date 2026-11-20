import React, { useMemo, useRef } from "react";
import { LuBookOpen, LuCalendarDays, LuClipboardCheck, LuFolderOpen, LuTriangleAlert } from "react-icons/lu";
import type { IconType } from "react-icons";
import styles from "./ReportOriginSelect.module.scss";
import SelectDropdown from "@/shared/components/overlay/dropdown/SelectDropdown";
import HintMessage from "@/shared/components/feedback/message/HintMessage";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import type { SelectDropdownOption } from "@/shared/types/components/dropdown.types";
import type { ReportOriginOption } from "../../hooks/useReportOriginOptions";
import type {
  ReportOriginConfig,
  ReportOriginKind,
} from "@/features/reports/constants/reportTypeVisuals";

interface ReportOriginSelectProps {
  origin: ReportOriginConfig;
  originName: string;
  options: ReportOriginOption[];
  value: string | undefined;
  onChange: (value: string | undefined) => void;
  isLoading: boolean;
  isError: boolean;
  // Mais itens do que o dropdown carrega: mostra a busca (vai ao servidor).
  searchable?: boolean;
  search?: string;
  onSearchChange?: (value: string | React.ChangeEvent<HTMLInputElement>) => void;
}

const ORIGIN_ICON: Record<ReportOriginKind, IconType> = {
  evaluation: LuClipboardCheck,
  project: LuFolderOpen,
  event: LuCalendarDays,
  discipline: LuBookOpen,
};

// Sentinela do "sem filtro" do comparativo — SelectDropdown não aceita
// `undefined` como valor de uma opção.
const ALL_OPTION_VALUE = "__all__";

const ORIGIN_SEARCH_PLACEHOLDER: Record<ReportOriginKind, string> = {
  evaluation: "Buscar pelo projeto ou avaliador...",
  project: "Buscar projeto...",
  event: "",
  discipline: "Buscar disciplina...",
};

const ORIGIN_EMPTY_MESSAGE: Record<ReportOriginKind, string> = {
  evaluation: "Nenhuma avaliação disponível neste evento.",
  project: "Nenhum projeto disponível neste evento.",
  event: "",
  discipline: "Nenhuma disciplina cadastrada neste evento.",
};

const ReportOriginSelect: React.FC<ReportOriginSelectProps> = ({
  origin,
  originName,
  options,
  value,
  onChange,
  isLoading,
  isError,
  searchable = false,
  search = "",
  onSearchChange,
}) => {
  const Icon = ORIGIN_ICON[origin.kind];
  const isOptional = !origin.required;

  // A busca troca as opções: o item já escolhido continua na lista mesmo fora do resultado.
  const selectedRef = useRef<ReportOriginOption | null>(null);
  const current = options.find((option) => option.value === value);
  if (current) selectedRef.current = current;
  const kept = !current && value && selectedRef.current?.value === value ? selectedRef.current : null;
  const visibleOptions = useMemo(() => (kept ? [kept, ...options] : options), [kept, options]);

  const dropdownOptions = useMemo<SelectDropdownOption<string>[]>(
    () =>
      isOptional
        ? [
            {
              value: ALL_OPTION_VALUE,
              label: origin.placeholder,
              icon: Icon,
              hasBottomDivider: visibleOptions.length > 0,
            },
            ...visibleOptions,
          ]
        : visibleOptions,
    [isOptional, origin.placeholder, Icon, visibleOptions],
  );

  // `event` não tem o que escolher: mostra o evento coberto, sem interação.
  if (origin.kind === "event") {
    return (
      <div className={styles.staticField}>
        <span className={styles.staticIcon}>
          <Icon size={18} />
        </span>
        <span className={styles.staticText}>
          <span className={styles.caption}>{origin.label}</span>
          <span className={styles.staticValue}>{originName}</span>
        </span>
      </div>
    );
  }

  const warning = visibleOptions.find((option) => option.value === value)?.warning;
  const isSearching = !!search.trim();
  const noOptions = !isLoading && !isError && options.length === 0 && !isSearching;
  const helper = isError
    ? "Não foi possível carregar as opções. Feche e abra o painel para tentar de novo."
    : noOptions && origin.required
      ? ORIGIN_EMPTY_MESSAGE[origin.kind]
      : isSearching && options.length === 0
        ? "Nada encontrado para essa busca."
        : null;

  return (
    <div className={styles.field}>
      <span className={styles.caption}>{origin.label}</span>
      {searchable && onSearchChange && (
        <SearchDynamicInputField
          value={search}
          onChange={onSearchChange}
          placeholder={ORIGIN_SEARCH_PLACEHOLDER[origin.kind]}
          variant="outlined"
          inputSize="md"
          showClear
        />
      )}
      <SelectDropdown<string>
        options={dropdownOptions}
        selected={value ?? (isOptional ? ALL_OPTION_VALUE : undefined)}
        onChange={(next) =>
          onChange(next === undefined || next === ALL_OPTION_VALUE ? undefined : next)
        }
        placeholder={isLoading ? "Carregando..." : origin.placeholder}
        icon={Icon}
        size="lg"
        radius="rounded"
        variant="red"
        dropdownMaxWidth={560}
        disabled={isLoading || isError || (origin.required && noOptions)}
        toggleDropdownStyle={{ width: "100%" }}
        containerDropdownStyle={{ width: "100%" }}
      />
      {helper && <p className={styles.helper}>{helper}</p>}
      {warning && (
        <div role="status">
          <HintMessage dismissible={false} variant="warning" icon={LuTriangleAlert}>
            {warning}
          </HintMessage>
        </div>
      )}
    </div>
  );
};

export default ReportOriginSelect;
