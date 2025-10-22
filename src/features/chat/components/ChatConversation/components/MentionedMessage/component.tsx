import { MentionedMessageData } from '@/shared/types/features/chat/chat-message.types';
import styles from './MentionedMessage.module.scss';

interface MentionedMessageProps {
  mentioned: MentionedMessageData;
}

const MentionedMessage = ({ mentioned }: MentionedMessageProps) => {
  const isUser = mentioned.ownMentionedMessage;

  return (
    <div
      className={styles.mentionedContainer}
      style={{ borderLeftColor: isUser ? "#f56c6cff" : "#fbeeeeff" }}
    >
      <div className={styles.sender}>
        {isUser ? "Você" : mentioned.senderName}
      </div>
      <div className={styles.content}>
        {mentioned.hasAudio && <span className={styles.audioIcon}>🎤</span>}
        {mentioned.content}
      </div>
    </div>
  );
};

export default MentionedMessage;