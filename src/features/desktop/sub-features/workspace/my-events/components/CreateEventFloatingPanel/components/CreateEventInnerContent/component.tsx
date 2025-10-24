// src/features/events/components/CreateEventFloatingPanelInnerContent.tsx
import React from "react";
import styles from "./CreateEventFloatingPanelInnerContent.module.scss";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import { useCreateEventForm } from "@/features/desktop/contexts/CreateEventContext";
import ActionButton from "@/shared/components/toggle/button/ActionButton";
import SecondaryButton from "@/shared/components/toggle/button/SecondaryButton";
import { useCreateEventHandler } from "../../hooks/useCreateEventHandler";
import CreateEventTabBar from "../CreateEventTabBar";
import CreateEventViewNavigation from "../views";
import { CreateEventTabType } from "@/shared/constants/options/tabs/event/createEventTab.options";
import { useTabNavigation } from "@/shared/hooks/internal-navigation/useTabNavigation";
import { InternalNavigationProvider } from "@/app/contexts/navigation/InternalNavigationContext/InternalNavigationProvider";

const CreateEventInnerContent: React.FC = () => {
  const { methods, requestClose, performCloseDirectly } = useCreateEventForm();
  const { handleCreateEvent, isSubmitLoading, submitDisabled } = useCreateEventHandler({ 
    methods, 
    onClose: performCloseDirectly ?? requestClose 
  });

  const {
    activeTab,
    previousTab,
    onTabChange,
  } = useTabNavigation<CreateEventTabType>("general");

  return (
    <InternalNavigationProvider<CreateEventTabType>
      initialView="general"
      viewMetadata={undefined}
    >
      <CreateEventInnerContentView
        activeTab={activeTab}
        previousTab={previousTab}
        onTabChange={onTabChange}
        requestClose={requestClose}
        handleCreateEvent={handleCreateEvent}
        isSubmitLoading={isSubmitLoading}
        submitDisabled={submitDisabled}
      />
    </InternalNavigationProvider>
  );
};

interface CreateEventInnerContentViewProps {
  activeTab: CreateEventTabType;
  previousTab: CreateEventTabType | null;
  onTabChange: (tab: CreateEventTabType) => void;
  requestClose: () => void;
  handleCreateEvent: () => void;
  isSubmitLoading: boolean;
  submitDisabled: boolean;
}

const CreateEventInnerContentView: React.FC<CreateEventInnerContentViewProps> = ({
  activeTab,
  previousTab,
  onTabChange,
  requestClose,
  handleCreateEvent,
  isSubmitLoading,
  submitDisabled,
}) => {
  return (
    <div className={styles.panelInner}>
      <div className={styles.headerWrapper}>
        <div className={styles.header}>
          <div className={styles.titleContainer}>
            <BaseIcon name={"HiOutlineSparkles"} size={24} color={"#555"} />
            <h2 className={styles.title}>Criar Evento</h2>
          </div>

          <button className={styles.closeButton} onClick={requestClose}>
            <BaseIcon name={"IoMdClose"} size={24} color={"#888"} />
          </button>
        </div>

        <div className={styles.tabBarWrapper}>
          <CreateEventTabBar onTabChange={onTabChange} activeTab={activeTab} />
        </div>
      </div>

      <div className={styles.content}>
        <CreateEventViewNavigation activeTab={activeTab} previousTab={previousTab} />
      </div>

      <div className={styles.actionsContainer}>
        <SecondaryButton text="Cancelar" onClick={requestClose} variant="simple" />
        <ActionButton
          nameIcon="HiOutlineSparkles"
          content="Criar Novo Evento"
          variant="red-accent"
          onClick={handleCreateEvent}
          disabled={submitDisabled}
          loading={isSubmitLoading}
        />
      </div>
    </div>
  );
};

export default CreateEventInnerContent;