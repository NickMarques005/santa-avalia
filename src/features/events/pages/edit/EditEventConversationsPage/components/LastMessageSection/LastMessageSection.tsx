import React, { useCallback } from "react";
import ContentGroup from "@/shared/components/composition/group/ContentGroup";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import DefaultLastMessageCard from "@/shared/components/display/card/chat/DefaultLastMessageCard";
import styles from "./LastMessageSection.module.scss";
import { LastMessagesSectionProps } from "./types";
import VirtualizedList from "@/shared/components/display/list/VirtualizedList";
import { LastMessage } from "@/shared/types/features/chat/chat-message.types";
import { FaClock } from "react-icons/fa6";

const LastMessagesSection: React.FC<LastMessagesSectionProps> = ({
  messages,
}) => {
  const hasLastMessages = messages && messages.length > 0;
  const renderItem = useCallback((item: LastMessage) => {
    return (
      <DefaultLastMessageCard
        key={item.id}
        userName={item.authorShot?.name || "Usuário"}
        message={item.message}
        conversationName={item.conversationName}
        messageTime={item.messageTime}
        onClick={() => console.log("Clicou na mensagem:", item.id)}
      />
    );
  }, []);
  return (
    <ContentGroup
      title="Últimas Mensagens"
      groupIcon={<FaClock color="currentColor" />}
      groupIconSize={18}
      hasDivider
    >
      <div className={styles.lastMessagesContent}>
        <div className={styles.virtualizedListWrapper}>
          <VirtualizedList
            items={messages}
            itemHeight={135}
            gap={4}
            renderItem={renderItem}
            className={styles.virtualizedList}
            paginatedSentinelHeight={135}
            emptyComponent={
              <EmptyStateFallback
                title="Nenhuma mensagem"
                description="As últimas mensagens das conversas aparecerão aqui"
                icon={<FaClock size={32} color="#cbd5e1" />}
                size="small"
                showCircularBackground
                centered
              />
            }
            isEmpty={!hasLastMessages}
          />
        </div>
      </div>
    </ContentGroup>
  );
};

export default LastMessagesSection;
