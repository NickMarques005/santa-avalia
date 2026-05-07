import Button from "@/shared/components/controls/toggle/button/Button";
import React from "react";
import SectionHeader from "@/shared/components/composition/section/SectionHeader";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";
import { mockPinnedConversations } from "@/shared/mocks/pinnedConversationsMockData";
import { mockAllConversations } from "@/shared/mocks/eventConversationsMockData";
import { mockLastMessages } from "@/shared/mocks/lastMessagesMockData";
import pageStyles from "../EditEventPages.module.scss";
import { useEventConversationActions } from "./hooks/useEventConversationActions";
import PinnedSection from "./components/PinnedSection";
import ConversationsSection from "./components/ConversationsSection";
import LastMessagesSection from "./components/LastMessageSection";
import { LuPlus } from "react-icons/lu";

const EditEventConversationsPage: React.FC = () => {
  const { isTabletSmallDown } = useResponsive();
  const { handleAddEventConversation, handleEventConversationAction } =
    useEventConversationActions();

  return (
    <div className={pageStyles.content}>
      <SectionHeader
        title="Conversas"
        description="Gerencie as conversas do seu evento"
        rightContent={
          !isTabletSmallDown && (
            <Button
              scheme="action"
              leftIcon={LuPlus}
              aria-label="Adicionar nova conversa"
              onClick={handleAddEventConversation}
            >
              Nova Conversa
            </Button>
          )
        }
      />

      <div className={pageStyles.sectionContainer}>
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
