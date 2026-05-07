import React, { useState } from "react";
import styles from "./EventFormsView.module.scss";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import images from "@/shared/utils/ui/images/images";
import BuilderEventFolderCard from "./components/BuilderEventFolderCard";
import FormSimpleItemCard from "@/shared/components/display/card/form/FormSimpleItemCard";
import { BuilderEventFolder } from "@/shared/types/features/builder/form-builder-import.types";
import CardSelectWrapper from "@/shared/components/controls/select/CardSelectWrapper";
import { useBuilderFormSelection } from "@/features/form-builder/contexts/BuilderFormSelectionContext/useBuilderFormSelection";
import BaseLoaderBox from "@/shared/components/feedback/loader/BaseLoaderBox";

const EventFormsView: React.FC = () => {
  const { state } = useBuilderFormSelection();
  const { eventFolders, selection, isLoadingForms } = state;
  const [expandedEventId, setExpandedEventId] = useState<string | null>(null);

  const toggleEvent = (eventId: string) => {
    setExpandedEventId((prev) => (prev === eventId ? null : eventId));
  };

  if (isLoadingForms) {
    return (
      <div className={styles.loadingState}>
        <BaseLoaderBox
          showLabel={false}
          color={"#999"}
          labelFontSize={14}
          size={36}
        />
      </div>
    );
  }

  if (eventFolders.length === 0) {
    return (
      <div className={styles.emptyState}>
        <EmptyStateFallback
          title="Nenhum evento encontrado"
          description="Crie um evento para organizar formulários"
          illustrationSrc={images.state_images.illustrations.large_not_found}
          illustrationAlt="Sem eventos"
          size="small"
        />
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <div className={styles.eventList}>
        {eventFolders.map((event: BuilderEventFolder) => {
          const isExpanded = expandedEventId === event.eventId;

          return (
            <div key={event.eventId} className={styles.eventSection}>
              <BuilderEventFolderCard
                eventId={event.eventId}
                eventName={event.eventName}
                eventImage={event.eventImage}
                formsCount={event.formsCount}
                isExpanded={isExpanded}
                onToggle={() => toggleEvent(event.eventId)}
              />

              {isExpanded && (
                <div className={styles.formsGrid}>
                  {event.forms.map((form) => (
                    <CardSelectWrapper
                      key={form.id}
                      id={form.id}
                      isSelected={selection.isSelected(form.id)}
                      onToggle={selection.toggleForm}
                      accentColor="red"
                      checkboxPosition="top-right"
                      ariaLabel={`Selecionar ${form.title}`}
                    >
                      <FormSimpleItemCard
                        key={form.id}
                        id={form.id}
                        title={form.title}
                        formSnapshotUrl={form.formSnapshotUrl}
                        questionsCount={form.questionsCount}
                      />
                    </CardSelectWrapper>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default EventFormsView;