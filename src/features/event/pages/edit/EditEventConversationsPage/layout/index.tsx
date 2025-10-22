import React from "react";
import styles from "./EditEventConversationsLayout.module.scss";
import FormHeader from "@/shared/components/form/FormHeader";
import PinnedSection from "../components/PinnedSection";
import ConversationsSection from "../components/ConversationsSection";
import LastMessagesSection from "../components/LastMessageSection";
import ActionButton from "@/shared/components/toggle/button/ActionButton";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { useEventConversationActions } from "../hooks/useEventConversationActions";
import { mockPinnedConversations } from "@/shared/mocks/pinnedConversationsMockData";
import { mockAllConversations } from "@/shared/mocks/eventConversationsMockData";
import { mockLastMessages } from "@/shared/mocks/lastMessagesMockData";


const EditEventConversationsLayout: React.FC = () => {

  const { isTabletSmallDown } = useResponsive();
  const {
    handleAddEventConversation,
    handleEventConversationAction } = useEventConversationActions();

  return (
    <div className={styles.content}>
      <FormHeader
        title="Conversas"
        description="Gerencie as conversas do seu evento"
        rightContent={
          !isTabletSmallDown &&
          <ActionButton
            nameIcon="FaPlus"
            iconSize={14}
            content="Nova Conversa"
            onClick={handleAddEventConversation}
            ariaLabel="Adicionar nova conversa"
            variant="default"
          />
        }
      />

      <div className={styles.sections}>
        <PinnedSection conversations={mockPinnedConversations} />
        <ConversationsSection
          conversations={mockAllConversations}
          onAction={handleEventConversationAction}
        />
        <LastMessagesSection messages={mockLastMessages} />
      </div>
    </div>
  );
};

export default EditEventConversationsLayout;