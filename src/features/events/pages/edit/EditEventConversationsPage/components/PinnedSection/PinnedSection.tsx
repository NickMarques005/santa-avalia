import React from "react";
import EmptyStateFallback from "@/shared/components/feedback/empty-state/EmptyStateFallback";
import DefaultConversationCard from "@/shared/components/display/card/chat/DefaultConversationCard";
import CollapsibleSection from "@/shared/components/composition/collapsible/CollapsibleSection";
import styles from "./PinnedSection.module.scss";
import { PinnedSectionProps } from "./types";
import { FaThumbtack } from "react-icons/fa6";

const PinnedSection: React.FC<PinnedSectionProps> = ({ conversations }) => {
  const hasPinned = conversations && conversations.length > 0;
  return (
    <CollapsibleSection
      title="Conversas Fixadas"
      description="Conversas marcadas como importantes"
      icon={FaThumbtack}
      iconSize={18}
      defaultExpanded
    >
      <div className={styles.pinnedContent}>
        {hasPinned ? (
          <div className={styles.pinnedList}>
            {conversations.map((c) => (
              <DefaultConversationCard
                key={c.id}
                conversationName={c.title}
                lastMessage={c.lastMessage}
                lastMessageTime={c.lastMessageTime}
                unreadCount={c.unreadCount}
                onClick={() => console.log("Clicou na conversa:", c.id)}
              />
            ))}
          </div>
        ) : (
          <EmptyStateFallback
            title="Nenhuma conversa fixada"
            description="Fixe conversas importantes para acesso rápido"
            icon={<FaThumbtack size={32} color="#cbd5e1" />}
            size="small"
            showCircularBackground
            centered
          />
        )}
      </div>
    </CollapsibleSection>
  );
};

export default PinnedSection;
