import React, { useState } from "react";
import styles from "./EventFormsView.module.scss";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import images from "@/shared/utils/ui/images/images";
import EventFolderSection from "./components/EventFolderSection";
import { BuilderEventFolder } from "@/features/form-builder/types/form-builder-import.types";
import { useBuilderFormSelection } from "@/features/form-builder/contexts/BuilderFormSelectionContext/useBuilderFormSelection";
import BaseLoaderBox from "@/shared/components/feedback/loader/BaseLoaderBox";
import { useLoadMoreSentinel } from "@/shared/hooks/ui/scroll/useLoadMoreSentinel";

const EventFormsView: React.FC = () => {
  const { state, actions } = useBuilderFormSelection();
  const {
    eventFolders,
    selection,
    isLoadingForms,
    hasMoreEventFolders,
    isLoadingMoreEventFolders,
    currentFormId,
  } = state;
  const [expandedEventId, setExpandedEventId] = useState<string | null>(null);

  const sentinelRef = useLoadMoreSentinel(
    hasMoreEventFolders,
    actions.fetchNextEventFoldersPage,
  );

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
        {eventFolders.map((event: BuilderEventFolder) => (
          <EventFolderSection
            key={event.eventId}
            event={event}
            isExpanded={expandedEventId === event.eventId}
            onToggle={() => toggleEvent(event.eventId)}
            selection={selection}
            excludeFormId={currentFormId}
          />
        ))}
      </div>

      {hasMoreEventFolders && (
        <div ref={sentinelRef} className={styles.loadMoreSentinel}>
          {isLoadingMoreEventFolders && (
            <BaseLoaderBox
              showLabel={false}
              color={"#999"}
              labelFontSize={14}
              size={24}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default EventFormsView;
