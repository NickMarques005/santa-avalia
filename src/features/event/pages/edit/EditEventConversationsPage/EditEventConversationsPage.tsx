import React from "react";
import styles from "./EditEventConversationsPage.module.scss";
import FormHeader from "@/shared/components/form/FormHeader";
import ActionButton from "@/shared/components/toggle/button/ActionButton";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { mockPinnedConversations } from "@/shared/mocks/pinnedConversationsMockData";
import { mockAllConversations } from "@/shared/mocks/eventConversationsMockData";
import { mockLastMessages } from "@/shared/mocks/lastMessagesMockData";
import { useEventConversationActions } from "@/features/event/hooks/edit/useEventConversationActions";
import PinnedSection from "@/features/event/components/edit/conversations/PinnedSection";
import ConversationsSection from "@/features/event/components/edit/conversations/ConversationsSection";
import LastMessagesSection from "@/features/event/components/edit/conversations/LastMessageSection";

const EditEventConversationsPage: React.FC = () => {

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
            variant="action"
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

export default EditEventConversationsPage;