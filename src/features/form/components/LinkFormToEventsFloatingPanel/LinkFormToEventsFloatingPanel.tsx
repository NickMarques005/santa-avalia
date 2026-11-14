import React, { useState } from "react";
import { LuLink } from "react-icons/lu";
import BaseFloatingPanel from "@/shared/components/overlay/floating-panel/BaseFloatingPanel";
import FloatingPanelHeader from "@/shared/components/overlay/floating-panel/FloatingPanelHeader";
import FloatingPanelContent from "@/shared/components/overlay/floating-panel/FloatingPanelContent";
import FloatingPanelFooter from "@/shared/components/overlay/floating-panel/FloatingPanelFooter";
import Button from "@/shared/components/controls/toggle/button/Button";
import CustomWrapper from "@/shared/components/composition/wrapper/CustomWrapper";
import ResourceToolbar from "@/shared/components/composition/toolbar/ResourceToolbar";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import CheckboxRow from "@/shared/components/controls/toggle/checkbox/CheckboxRow";
import { useSearchInput } from "@/shared/hooks/controls/useSearchInput";
import { useRequestToast } from "@/shared/hooks/toast/useRequestToast";
import { useGetMyEvents } from "@/features/events/services/useGetMyEvents.api";
import { useAttachFormToEvents } from "@/features/form/services/useAttachFormToEvents.api";
import { useLinkFormToEvents } from "@/features/form/contexts/LinkFormToEventsContext";
import styles from "./LinkFormToEventsFloatingPanel.module.scss";

function extractErrorMessage(error: unknown, fallback: string): string {
  return error instanceof Error && error.message ? error.message : fallback;
}

interface LinkFormToEventsPanelBodyProps {
  formId: string;
  onClose: () => void;
}

const LinkFormToEventsPanelBody: React.FC<LinkFormToEventsPanelBodyProps> = ({
  formId,
  onClose,
}) => {
  const { success, error } = useRequestToast();
  const eventSearch = useSearchInput({ debounceMs: 300 });
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  // Lista capada (sem "carregar mais"), mesmo padrão do picker de templates
  // em CreateEventFormFloatingPanel — busca cobre o caso de o usuário ter
  // muitos eventos.
  const eventsQuery = useGetMyEvents({
    limit: 20,
    search: eventSearch.debouncedSearch || undefined,
  });
  const events = eventsQuery.data?.pages[0]?.data ?? [];

  const attachMutation = useAttachFormToEvents();

  const toggleEvent = (eventId: string, checked: boolean) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (checked) next.add(eventId);
      else next.delete(eventId);
      return next;
    });
  };

  const handleSubmit = async () => {
    if (selectedIds.size === 0) return;
    try {
      await attachMutation.mutateAsync({
        formId,
        payload: { eventIds: Array.from(selectedIds) },
      });
      success(
        selectedIds.size === 1
          ? "O formulário foi vinculado a 1 evento"
          : `O formulário foi vinculado a ${selectedIds.size} eventos`,
        "Formulário vinculado com sucesso",
      );
      setSelectedIds(new Set());
      onClose();
    } catch (e) {
      error(extractErrorMessage(e, "Não foi possível vincular o formulário."));
    }
  };

  return (
    <>
      <FloatingPanelHeader
        title="Vincular a evento(s)"
        icon={LuLink}
        subtitle="Escolha um ou mais eventos para usar este formulário."
        onClose={onClose}
      />

      <FloatingPanelContent>
        <CustomWrapper fullHeight={false}>
          <ResourceToolbar
            searchValue={eventSearch.search}
            onSearchChange={eventSearch.onSearchChange}
            searchPlaceholder="Buscar eventos..."
          />
        </CustomWrapper>

        <CustomWrapper>
          {events.length === 0 && !eventsQuery.isLoading ? (
            <EmptyStateFallback
              title="Nenhum evento encontrado"
              description="Tente outra busca."
            />
          ) : (
            <div className={styles.eventList}>
              {events.map((event) => (
                <CheckboxRow
                  key={event.id}
                  id={`link-form-event-${event.id}`}
                  label={event.name}
                  checked={selectedIds.has(event.id)}
                  onChange={(checked) => toggleEvent(event.id, checked)}
                  avatarUrl={event.imageUrl ?? undefined}
                />
              ))}
            </div>
          )}
        </CustomWrapper>
      </FloatingPanelContent>

      <FloatingPanelFooter>
        <Button
          type="button"
          scheme="neutral"
          variant="outline"
          onClick={onClose}
          disabled={attachMutation.isPending}
        >
          Cancelar
        </Button>
        <Button
          leftIcon={LuLink}
          onClick={handleSubmit}
          loading={attachMutation.isPending}
          disabled={selectedIds.size === 0}
        >
          Vincular
        </Button>
      </FloatingPanelFooter>
    </>
  );
};

const LinkFormToEventsFloatingPanel: React.FC = () => {
  const { isOpen, formId, close } = useLinkFormToEvents();

  return (
    <BaseFloatingPanel
      isOpen={isOpen}
      onClose={close}
      height="100%"
      size="sm"
      overflow="hidden"
    >
      {formId && (
        <LinkFormToEventsPanelBody key={formId} formId={formId} onClose={close} />
      )}
    </BaseFloatingPanel>
  );
};

export default LinkFormToEventsFloatingPanel;
