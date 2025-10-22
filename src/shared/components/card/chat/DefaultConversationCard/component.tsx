import React from "react";
import styles from "./DefaultConversationCard.module.scss";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import { DefaultConversationCardProps } from "./types";

const DefaultConversationCard: React.FC<DefaultConversationCardProps> = ({
  conversationName,
  lastMessage,
  lastMessageTime,
  unreadCount = 0,
  imageUrl,
  onClick,
}) => {
  return (
    <div className={styles.card} onClick={onClick}>
      <div className={styles.imageContainer}>
        {imageUrl ? (
          <img src={imageUrl} alt={conversationName} className={styles.image} />
        ) : (
          <div className={styles.placeholder}>
            <BaseIcon name="FaComments" size={20} color="#fff" />
          </div>
        )}
      </div>

      <div className={styles.content}>
        <h4 className={styles.conversationName}>{conversationName}</h4>
        <p className={styles.lastMessage}>{lastMessage}</p>
      </div>

      <div className={styles.rightContent}>
        <span className={styles.time}>{lastMessageTime}</span>
        {unreadCount > 0 && (
          <div className={styles.unreadBadge}>
            <span>{unreadCount}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default DefaultConversationCard;