import React, { useEffect, useMemo, useState } from "react";
import { LuCheck, LuLibrary, LuSearch } from "react-icons/lu";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import BaseInputField from "@/shared/components/controls/input/BaseInputField";
import PillFilterGroup from "@/shared/components/filter/PillFilterGroup";
import Pagination from "@/shared/components/navigation/pagination/BasePagination";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import Button from "@/shared/components/controls/toggle/button/Button";
import useDebouncedValue from "@/shared/hooks/time/delay/useDebounceValue";
import { TYPE_CONFIG } from "@/features/reports/constants/reportTypeConfig";
import { builtinReportPresets } from "@/features/reports/constants/reportPresets.constants";
import type { ReportContext } from "@/features/reports/types/report.types";
import { REPORT_FORMAT_OPTIONS } from "@/features/reports/components/GenerateReportFloatingPanel/constants/generateReportPanel.constants";
import { presetFromTemplate } from "@/features/reports/helpers/reportPreset.helpers";
import type { ReportPreset } from "@/features/reports/types/reportPreset.types";
import { useListReportTemplates } from "@/features/templates/services/report/reportTemplateApi";
import styles from "./ReportTemplatePickerPanel.module.scss";

const PAGE_SIZE = 6;

type PickerTab = "saved" | "builtin";

const TAB_OPTIONS: { label: string; value: PickerTab }[] = [
  { label: "Meus templates", value: "saved" },
  { label: "Modelos prontos", value: "builtin" },
];

const formatLabel = (format: ReportPreset["format"]) =>
  REPORT_FORMAT_OPTIONS.find((option) => option.value === format)?.label ?? format.toUpperCase();

interface ReportTemplatePickerPanelProps {
  isOpen: boolean;
  // Só os modelos do contexto da origem (evento × apresentação).
  context: ReportContext;
  onClose: () => void;
  onConfirm: (preset: ReportPreset) => void;
}

// Monta do zero a cada abertura (fica dentro do BaseFloatingPanel) — busca, página e escolha começam limpas.
const PanelBody: React.FC<Omit<ReportTemplatePickerPanelProps, "isOpen">> = ({ context, onClose, onConfirm }) => {
  const [tab, setTab] = useState<PickerTab>("saved");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  // O preset inteiro (não só o id): a escolha sobrevive à troca de página/aba.
  const [selected, setSelected] = useState<ReportPreset | null>(null);

  const debouncedSearch = useDebouncedValue(search.trim(), 400);
  useEffect(() => setPage(1), [debouncedSearch, tab]);

  const savedQuery = useListReportTemplates({
    page,
    limit: PAGE_SIZE,
    search: debouncedSearch,
    sort: "mostUsed",
    context,
    enabled: tab === "saved",
  });

  const savedPresets = useMemo(() => (savedQuery.data?.data ?? []).map(presetFromTemplate), [savedQuery.data]);
  const builtinPresets = useMemo(() => {
    const term = debouncedSearch.toLowerCase();
    const builtin = builtinReportPresets(context);
    return term ? builtin.filter((preset) => preset.title.toLowerCase().includes(term)) : builtin;
  }, [debouncedSearch, context]);

  const presets = tab === "saved" ? savedPresets : builtinPresets;
  const isLoading = tab === "saved" && savedQuery.isLoading;
  const totalPages = tab === "saved" ? Math.max(1, Math.ceil((savedQuery.data?.total ?? 0) / PAGE_SIZE)) : 1;

  return (
    <>
      <FloatingPanelHeader
        title="Escolher modelo"
        subtitle="Preenche tipo, formato e conteúdo de uma só vez — você ainda ajusta antes de gerar."
        icon={LuLibrary}
        onClose={onClose}
      />

      <FloatingPanelContent>
        <div className={styles.body}>
          <div className={styles.toolbar}>
            <PillFilterGroup options={TAB_OPTIONS} selected={tab} onChange={(value) => setTab(value as PickerTab)} hasSlider={false} />
            <div className={styles.search}>
              <BaseInputField
                id="report-template-picker-search"
                leftIcon={LuSearch}
                placeholder="Buscar modelo por nome..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          {isLoading ? (
            <div className={styles.state} role="status" aria-live="polite">
              <BaseLoader size={28} color="#999" />
            </div>
          ) : presets.length === 0 ? (
            <p className={styles.state}>
              {debouncedSearch
                ? `Nenhum modelo encontrado para "${debouncedSearch}".`
                : tab === "saved"
                  ? "Você ainda não tem templates de relatório. Use um modelo pronto ou salve um a partir de um relatório."
                  : "Nenhum modelo pronto disponível."}
            </p>
          ) : (
            <ul className={styles.list} role="radiogroup" aria-label="Modelos de relatório">
              {presets.map((preset) => {
                const typeConfig = TYPE_CONFIG[preset.type];
                const Icon = preset.icon ?? typeConfig.icon;
                const isSelected = selected?.id === preset.id;
                return (
                  <li key={preset.id}>
                    <button
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      className={styles.card}
                      data-selected={isSelected || undefined}
                      style={{ "--accent": typeConfig.accent, "--accent-rgb": typeConfig.accentRgb } as React.CSSProperties}
                      onClick={() => setSelected(preset)}
                    >
                      <span className={styles.iconTile}>
                        <Icon size={18} />
                      </span>
                      <span className={styles.cardBody}>
                        <span className={styles.cardTitle}>{preset.title}</span>
                        {preset.description && <span className={styles.cardDescription}>{preset.description}</span>}
                        <span className={styles.chips}>
                          <span className={styles.chip}>{typeConfig.label}</span>
                          <span className={styles.chip}>{formatLabel(preset.format)}</span>
                        </span>
                      </span>
                      <span className={styles.check} aria-hidden="true">
                        {isSelected && <LuCheck size={14} />}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          )}

          {totalPages > 1 && (
            <div className={styles.pagination}>
              <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} size="sm" disabled={savedQuery.isFetching} />
            </div>
          )}
        </div>
      </FloatingPanelContent>

      <FloatingPanelFooter>
        <Button type="button" scheme="neutral" variant="outline" onClick={onClose}>
          Cancelar
        </Button>
        <Button type="button" disabled={!selected} onClick={() => selected && onConfirm(selected)}>
          Usar modelo
        </Button>
      </FloatingPanelFooter>
    </>
  );
};

const ReportTemplatePickerPanel: React.FC<ReportTemplatePickerPanelProps> = ({ isOpen, ...rest }) => (
  <BaseFloatingPanel isOpen={isOpen} onClose={rest.onClose} size="md" hasOverlay height="min(720px, calc(100vh - 3rem))">
    <PanelBody {...rest} />
  </BaseFloatingPanel>
);

export default ReportTemplatePickerPanel;
