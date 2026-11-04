import React, { useMemo } from "react";
import { LuCalendarX } from "react-icons/lu";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import SearchDynamicInputField from "@/shared/components/controls/input/SearchDynamicInputField";
import BaseLoader from "@/shared/components/feedback/loader/BaseLoader";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import type { MyEventItem } from "@/features/events/types/event.item.types";
import CreateReportEventRow from "../CreateReportEventRow/CreateReportEventRow";
import styles from "./CreateReportEventPicker.module.scss";

interface CreateReportEventPickerProps {
  events: MyEventItem[];
  isLoading: boolean;
  isError: boolean;
  onSelect: (event: MyEventItem) => void;
}

// Passo 0 — só eventos encerrados/concluídos chegam aqui (a geração manual
// exige isso, RDN §5.2); agendar relatório antes do encerramento continua na
// página de relatórios do próprio evento.
const CreateReportEventPicker: React.FC<CreateReportEventPickerProps> = ({
  events,
  isLoading,
  isError,
  onSelect,
}) => {
  const { search, onSearchChange } = useSearchInput();

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return term ? events.filter((event) => event.name.toLowerCase().includes(term)) : events;
  }, [events, search]);

  const renderList = () => {
    if (isLoading) {
      return (
        <div className={styles.center} role="status" aria-live="polite">
          <BaseLoader size={32} color="#999" />
        </div>
      );
    }

    if (isError) {
      return (
        <EmptyStateFallback
          icon={<LuCalendarX />}
          title="Não foi possível carregar seus eventos."
          description="Verifique sua conexão e tente de novo."
          size="small"
          variant="minimal"
        />
      );
    }

    if (filtered.length === 0) {
      return (
        <EmptyStateFallback
          icon={<LuCalendarX />}
          title={events.length === 0 ? "Nenhum evento encerrado ainda." : "Nenhum evento encontrado."}
          description={
            events.length === 0
              ? "Relatórios só podem ser gerados depois que um evento for encerrado."
              : "Tente outro nome."
          }
          size="small"
          variant="minimal"
        />
      );
    }

    return (
      <ul className={styles.list}>
        {filtered.map((event) => (
          <li key={event.id}>
            <CreateReportEventRow event={event} onClick={() => onSelect(event)} />
          </li>
        ))}
      </ul>
    );
  };

  return (
    <section className={styles.card}>
      <header className={styles.header}>
        <h2 className={styles.title}>0. Evento</h2>
        <p className={styles.description}>
          Escolha o evento encerrado que será a base do relatório. Eventos em andamento ou agendados
          não aparecem aqui.
        </p>
      </header>

      <SearchDynamicInputField
        value={search}
        onChange={onSearchChange}
        placeholder="Buscar evento..."
        inputSize="md"
        variant="filled"
      />

      {renderList()}
    </section>
  );
};

export default CreateReportEventPicker;
