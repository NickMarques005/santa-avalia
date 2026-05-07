import styles from './ChatMessageList.module.scss';
import { useMemo, useRef, useEffect } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import ChatMessageItem from '../ChatMessageItem/ChatMessageItem';
import { ChatMessageListProps } from './types';
import GenericLoader from '@/shared/components/feedback/loader/GenericLoader';
import { useAutoScrollForNewMessages } from './hooks/useAutoScrollForNewMessages';
import { useMemberMap } from './hooks/useMemberMap';
import { useReverseInfiniteScroll } from '@/shared/hooks/ui/scroll/useReverseInfiniteScroll';

const ChatMessageList = ({
  messages,
  members,
  currentUserId,
  onLoadMore,
  isLoadingMore = false,
  bottomListOffset = "70px"
}: ChatMessageListProps) => {
  const listRef = useRef<HTMLDivElement>(null);

  const { listEndRef, handleNewMessages } = useAutoScrollForNewMessages({ listRef });

  useReverseInfiniteScroll({
    listRef,
    onLoadMore,
    isLoadingMore,
  });

  useEffect(() => {
    handleNewMessages();
  }, [messages, handleNewMessages]);

  const memberMap = useMemberMap(members);

  const sortedMessages = useMemo(() => {
    return [...messages].sort(
      (a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime()
    );
  }, [messages]);

  const rowVirtualizer = useVirtualizer({
    count: sortedMessages.length,
    getScrollElement: () => listRef.current,
    estimateSize: () => 130,
    overscan: 0,
  });

  return (
    <div
      ref={listRef}
      className={styles.chatMessageList}
      style={{
        paddingBottom: bottomListOffset
      }}>
      {isLoadingMore && (
        <div className={styles.loadingMoreTop}>
          <GenericLoader />
        </div>
      )}

      <div
        style={{
          height: rowVirtualizer.getTotalSize(),
          position: 'relative',
        }}
      >
        {rowVirtualizer.getVirtualItems().map((virtualRow, index, array) => {
          const i = virtualRow.index;
          const message = sortedMessages[i];
          const member = memberMap.get(message.authorId);
          const ownMessage = message.authorId === currentUserId;

          const prevMessage = sortedMessages[i - 1];
          const nextMessage = sortedMessages[i + 1];

          const isFirstOfGroup = !prevMessage || prevMessage.authorId !== message.authorId;
          const isLastOfGroup = !nextMessage || nextMessage.authorId !== message.authorId;
          const isSingleMessage = isFirstOfGroup && isLastOfGroup;
          const isLastVisible = index === array.length - 1;

          return (
            <div
              key={message.id}
              data-index={virtualRow.index}
              ref={(el) => {
                rowVirtualizer.measureElement(el);
                if (isLastVisible) listEndRef.current = el;
              }}
              style={{
                position: 'absolute',
                top: 0,
                transform: `translateY(${virtualRow.start}px)`,
                width: '100%',
              }}
            >
              <ChatMessageItem
                message={message}
                member={member}
                ownMessage={ownMessage}
                mentionedMessage={message.mentionedMessage}
                firstOfGroup={isFirstOfGroup}
                lastOfGroup={isLastOfGroup}
                singleMessage={isSingleMessage}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ChatMessageList;