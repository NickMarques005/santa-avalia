import React, { useCallback } from "react";
import FormGroup from "@/shared/components/form/FormGroup";
import EmptyStateFallback from "@/shared/components/fallback/EmptyStateFallback";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import DefaultLastMessageCard from "@/shared/components/card/chat/DefaultLastMessageCard";
import styles from "./LastMessageSection.module.scss";
import { LastMessagesSectionProps } from "./types";
import VirtualizedList from "@/shared/components/list/VirtualizedList";
import { LastMessage } from "@/shared/types/features/chat/chat-message.types";

const LastMessagesSection: React.FC<LastMessagesSectionProps> = ({ messages }) => {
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
        <FormGroup title="Últimas Mensagens" groupIcon="FaClock" groupIconSize={18} hasDivider>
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
                                icon={<BaseIcon name="FaClock" size={32} color="#cbd5e1" />}
                                size="small"
                                showCircularBackground
                                centered
                            />
                        }
                        isEmpty={!hasLastMessages}
                    />
                </div>
            </div>
        </FormGroup>
    );
};

export default LastMessagesSection;