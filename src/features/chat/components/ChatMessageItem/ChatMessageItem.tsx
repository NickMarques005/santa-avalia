import styles from './ChatMessageItem.module.scss';
import ProfileAvatar from "@/shared/components/primitives/avatar/ProfileAvatar";
import MentionedMessage from "../MentionedMessage/MentionedMessage";
import { ChatMessageItemProps } from './types';
import clsx from 'clsx';

const ChatMessageItem = ({
  message,
  member,
  ownMessage,
  mentionedMessage,
  firstOfGroup,
  lastOfGroup,
  singleMessage,
  showAvatar = true,
}: ChatMessageItemProps) => {

  const isGroupedMessage = !singleMessage;
  const isNotFirstOrLast = !firstOfGroup && !lastOfGroup;

  return (
    <div
      className={clsx(
        styles.messageContainer,
        ownMessage ? styles.own : styles.other,
        {
          [styles.firstOfGroup]: isGroupedMessage && firstOfGroup,
          [styles.lastOfGroup]: isGroupedMessage && lastOfGroup,
          [styles.singleMessage]: singleMessage,
          [styles.middleMessage]: isGroupedMessage && isNotFirstOrLast
        }
      )}
    >
      {!ownMessage && showAvatar && (
        <div className={styles.avatar}>
          {
            firstOfGroup &&
            <ProfileAvatar
              backgroundColor={"linear-gradient(45deg, #8f2222ff, #da2d47ff)"}
              size={36}
              avatarImage={member?.avatar}
            />
          }
        </div>
      )}

      <div className={clsx(styles.bubbleContainer, ownMessage ? styles.own : styles.other)}>
        {!ownMessage && firstOfGroup && (
          <div className={styles.senderName}>{member?.name}</div>
        )}

        <div
          className={clsx(styles.bubble, ownMessage ? styles.own : styles.other)}
        >
          {mentionedMessage && (
            <MentionedMessage mentioned={mentionedMessage} />
          )}

          <div className={clsx(styles.messageContent, ownMessage ? styles.own : styles.other)}>
            {message.content}
          </div>

          <div className={clsx(styles.timestamp, ownMessage ? styles.own : styles.other)}>
            {new Date(message.createdAt).toLocaleTimeString([], {
              hour: "2-digit",
              minute: "2-digit",
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatMessageItem;