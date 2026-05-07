import React from "react";
import styles from "./VerticalConversationCard.module.scss";
import { VerticalConversationCardProps } from "./types";
import { FaComments } from "react-icons/fa6";
const VerticalConversationCard: React.FC<VerticalConversationCardProps> = ({
  conversationName,
  unreadCount = 0,
  imageUrl,
  onClick
}) => {
  return <div className={styles.card} onClick={onClick}>
      <div className={styles.imageWrapper}>
        <div className={styles.imageContainer}>
          {imageUrl ? <img src={imageUrl} alt={conversationName} className={styles.image} /> : <div className={styles.placeholder}>
              <FaComments size={24} color="#fff" />
            </div>}
        </div>
        {unreadCount > 0 && <div className={styles.unreadBadge}>
            <span>{unreadCount}</span>
          </div>}
      </div>
      <h4 className={styles.conversationName}>{conversationName}</h4>
    </div>;
};
export default VerticalConversationCard;