import React, { useMemo, useState } from "react";
import { LuCalendarDays, LuCalendarX, LuPresentation } from "react-icons/lu";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import ToggleGroup from "@/shared/components/controls/toggle/group/ToggleGroup/index";
import type { ViewToggleOption } from "@/shared/types/controls/view.types";
import type { ReportContext } from "@/features/reports/types/report.types";
import type { ReportOriginRowItem } from "../../helpers/reportOriginRow.helpers";
import CreateReportOriginRow from "../CreateReportOriginRow/CreateReportOriginRow";
import styles from "./CreateReportOriginPicker.module.scss";

export interface ReportOriginList {
  items: ReportOriginRowItem[];
  isLoading: boolean;
  isError: boolean;
}

interface CreateReportOriginPickerProps {
  sources: Record<ReportContext, ReportOriginList>;
  // Aba inicial (ex.: o contexto do modelo vindo da biblioteca).
  initialContext?: ReportContext;
  onSelect: (item: ReportOriginRowItem) => void;
}

// Textos de cada aba — a regra (só encerrados, só quem gerencia) fica nos hooks que montam as listas.
const COPY: Record<ReportContext, { search: string; loadError: string; empty: string; emptyHint: string; notFound: string }> = {
  event: {
    search: "Buscar evento...",
    loadError: "Não foi possível carregar seus eventos.",
    empty: "Nenhum evento encerrado ainda.",
    emptyHint: "Relatórios só podem ser gerados depois que um evento for encerrado.",
    notFound: "Nenhum evento encontrado.",
  },
  presentation: {
    search: "Buscar apresentação...",
    loadError: "Não foi possível carregar suas apresentações.",
    empty: "Nenhuma apresentação encerrada que você gerencie.",
    emptyHint: "Relatórios de apresentação são gerados pela gestão, depois que ela é encerrada.",
    notFound: "Nenhuma apresentação encontrada.",
  },
};

const TABS: ViewToggleOption<ReportContext>[] = [
  { value: "event", label: "Eventos", icon: LuCalendarDays },
  { value: "presentation", label: "Apresentações", icon: LuPresentation },
];

// Passo 0 — só origens encerradas chegam aqui (a geração manual exige isso); agendar relatório antes do
// encerramento continua na página de relatórios do próprio evento.
const CreateReportOriginPicker: React.FC<CreateReportOriginPickerProps> = ({ sources, initialContext = "event", onSelect }) => {
  const [context, setContext] = useState<ReportContext>(initialContext);
  const { search, onSearchChange } = useSearchInput();
  const { items, isLoading, isError } = sources[context];
  const copy = COPY[context];

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return term ? items.filter((item) => item.name.toLowerCase().includes(term)) : items;
  }, [items, search]);

  const renderList = () => {
    if (isLoading) {
      return (
        <div className={styles.center} role="status" aria-live="polite">
          <BaseLoader size={32} color="#999" />
        </div>
      );
    }

    if (isError) {
      return <EmptyStateFallback icon={<LuCalendarX />} title={copy.loadError} description="Verifique sua conexão e tente de novo." size="small" variant="minimal" />;
    }

    if (filtered.length === 0) {
      return (
        <EmptyStateFallback
          icon={<LuCalendarX />}
          title={items.length === 0 ? copy.empty : copy.notFound}
          description={items.length === 0 ? copy.emptyHint : "Tente outro nome."}
          size="small"
          variant="minimal"
        />
      );
    }

    return (
      <ul className={styles.list}>
        {filtered.map((item) => (
          <li key={`${item.context}-${item.id}`}>
            <CreateReportOriginRow item={item} onClick={() => onSelect(item)} />
          </li>
        ))}
      </ul>
    );
  };

  return (
    <section className={styles.card}>
      <header className={styles.header}>
        <h2 className={styles.title}>0. Origem</h2>
        <p className={styles.description}>
          Escolha o evento ou a apresentação encerrada que será a base do relatório. O que ainda está em andamento não
          aparece aqui.
        </p>
      </header>

      <ToggleGroup options={TABS} value={context} onChange={setContext} />

      <SearchDynamicInputField value={search} onChange={onSearchChange} placeholder={copy.search} inputSize="md" variant="filled" />

      {renderList()}
    </section>
  );
};

export default CreateReportOriginPicker;
