import Button from "@/shared/components/controls/toggle/button/Button";
import React from "react";
import styles from "./CreateEventFloatingPanelInnerContent.module.scss";
import { useCreateEventForm } from "@/features/desktop/contexts/CreateEventContext";
import { useCreateEventHandler } from "../../hooks/useCreateEventHandler";
import CreateEventTabBar from "../CreateEventTabBar";
import CreateEventViewNavigation from "../views";
import { CreateEventTabType } from "@/shared/constants/options/tabs/event/createEventTab.options";
import { useTabNavigation } from "@/shared/hooks/internal-navigation/useTabNavigation";
import { InternalNavigationProvider } from "@/app/contexts/navigation/InternalNavigationContext/InternalNavigationProvider";
import { HiOutlineSparkles } from "react-icons/hi2";
import { IoMdClose } from "react-icons/io";
import { CreateEventInnerContentViewProps } from "./types";
import ConfirmationFloatingPanel from "@/shared/components/overlay/floating-panel/ConfirmationFloatingPanel/ConfirmationFloatingPanel";

const CreateEventInnerContent: React.FC = () => {
  const { methods, requestClose, performCloseDirectly } = useCreateEventForm();
  const { activeTab, previousTab, onTabChange } =
    useTabNavigation<CreateEventTabType>("general");

  const { handleCreateEvent, isSubmitLoading, submitDisabled, confirmationProps } =
    useCreateEventHandler({
      methods,
      onClose: performCloseDirectly ?? requestClose,
      activeTab,
      onTabChange,
    });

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

      <ConfirmationFloatingPanel {...confirmationProps} />
    </InternalNavigationProvider>
  );
};

const CreateEventInnerContentView: React.FC<
  CreateEventInnerContentViewProps
> = ({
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
            <HiOutlineSparkles size={24} color={"#555"} />
            <h2 className={styles.title}>Criar Evento</h2>
          </div>

          <button className={styles.closeButton} onClick={requestClose}>
            <IoMdClose size={24} color={"#888"} />
          </button>
        </div>

        <div className={styles.tabBarWrapper}>
          <CreateEventTabBar onTabChange={onTabChange} activeTab={activeTab} />
        </div>
      </div>

      <div className={styles.content}>
        <CreateEventViewNavigation
          activeTab={activeTab}
          previousTab={previousTab}
        />
      </div>

      <div className={styles.actionsContainer}>
        <Button scheme="neutral" variant="outline" onClick={requestClose}>
          Cancelar
        </Button>
        <Button
          leftIcon={HiOutlineSparkles}
          onClick={handleCreateEvent}
          disabled={submitDisabled}
          loading={isSubmitLoading}
        >
          Criar Novo Evento
        </Button>
      </div>
    </div>
  );
};

export default CreateEventInnerContent;