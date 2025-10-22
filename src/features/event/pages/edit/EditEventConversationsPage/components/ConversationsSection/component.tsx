import React from "react";
import EmptyStateFallback from "@/shared/components/fallback/EmptyStateFallback";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import FormGroup from "@/shared/components/form/FormGroup";
import DefaultSlider from "@/shared/components/slider/DefaultSlider";
import VerticalConversationCard from "@/shared/components/card/chat/VerticalConversationCard";
import styles from "./ConversationsSection.module.scss";
import { ConversationsSectionProps } from "./types";
import ActionDropdown from "@/shared/components/dropdown/ActionDropdown";
import { eventConversationActionDropdownOptions } from "@/shared/constants/options/dropdown/event/eventConversationActionDropdown.options";

const ConversationsSection: React.FC<ConversationsSectionProps> = ({
  conversations,
  onAction
}) => {
  const hasConversations = conversations && conversations.length > 0;
  return (
    <FormGroup
      title="Todas as Conversas"
      description="Navegue por todas as conversas do evento"
      groupIcon="FaComments"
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
            icon={<BaseIcon name="FaComments" size={32} color="#cbd5e1" />}
            size="small"
            showCircularBackground
            centered
          />
        )}
      </div>
    </FormGroup>
  );
};

export default ConversationsSection;