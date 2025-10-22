import { ChatConversationViewProps } from "./types";
import styles from "./ChatConversationView.module.scss";
import ChatConversationHeader from "./components/ChatConversationHeader/component";
import ChatMessageList from "../../ChatConversation/components/ChatMessageList/component";
import { useChatMessage } from "@/app/contexts/global/app/chat/ChatMessageContext";
import { useUser } from "@/app/contexts/global/user/UserContext";
import ChatInput from "../../ChatConversation/components/ChatInput/component";

const ChatConversationView = ({
    group, members, onBack, canGoBack,
    onChatMembers
}: ChatConversationViewProps) => {
    const { conversations } = useChatMessage();
    const { user } = useUser();

    const currentConversation = conversations[group.id];

    return (
        <div className={styles.viewContainer}>
            <ChatConversationHeader
                group={group}
                members={members}
                onBack={onBack}
                canGoBack={canGoBack}
                onChatMembers={onChatMembers} />
            <div className={styles.messagesContainer}>
                {
                    user &&
                    <ChatMessageList
                        messages={currentConversation.messages}
                        members={members}
                        currentUserId={user.id}
                        isLoadingMore={false}
                        bottomListOffset={"84px"}
                    />
                }
            </div>
            <div className={styles.inputWrapper}>
                {
                    user && <ChatInput
                        userId={user.id}
                        username={user.username}
                        name={user.name}
                        avatar={user.avatar}
                    />
                }
            </div>
        </div>
    );
};

export default ChatConversationView;