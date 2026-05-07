import React from "react";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import ContentGroup from "@/shared/components/composition/group/ContentGroup";
import DefaultSlider from "@/shared/components/media/slider/DefaultSlider";
import VerticalConversationCard from "@/shared/components/display/card/chat/VerticalConversationCard";
import styles from "./ConversationsSection.module.scss";
import { ConversationsSectionProps } from "./types";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { eventConversationActionDropdownOptions } from "@/shared/constants/options/dropdown/event/eventConversationActionDropdown.options";
import { FaComments } from "react-icons/fa6";

const ConversationsSection: React.FC<ConversationsSectionProps> = ({
  conversations,
  onAction,
}) => {
  const hasConversations = conversations && conversations.length > 0;
  return (
    <ContentGroup
      title="Todas as Conversas"
      description="Navegue por todas as conversas do evento"
      groupIcon={<FaComments color="currentColor" />}
      groupIconSize={18}
      hasDivider
      smallContent={
        <ActionDropdown
          actions={eventConversationActionDropdownOptions}
          onSelect={onAction}
          variant="toggle-icon-light"
          ariaLabel="Mais ações"
          iconSize={20}
        />
      }
    >
      <div className={styles.conversationsContent}>
        {hasConversations ? (
          <DefaultSlider>
            {conversations.map((c) => (
              <VerticalConversationCard
                key={c.id}
                conversationName={c.title}
                unreadCount={c.unreadCount}
                onClick={() => console.log("Clicou na conversa:", c.id)}
              />
            ))}
          </DefaultSlider>
        ) : (
          <EmptyStateFallback
            title="Nenhuma conversa"
            description="Crie conversas para organizar a comunicação do evento"
            icon={<FaComments size={32} color="#cbd5e1" />}
            size="small"
            showCircularBackground
            centered
          />
        )}
      </div>
    </ContentGroup>
  );
};

export default ConversationsSection;
