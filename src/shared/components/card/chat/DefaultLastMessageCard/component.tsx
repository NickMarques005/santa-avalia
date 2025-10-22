import React from "react";
import styles from "./DefaultLastMessageCard.module.scss";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import { DefaultLastMessageCardProps } from "./types";
import { formatMessageTime } from "@/shared/utils/date/formatDate";

const DefaultLastMessageCard: React.FC<DefaultLastMessageCardProps> = ({
    userName,
    userImageUrl,
    message,
    conversationName,
    conversationImageUrl,
    messageTime,
    onClick,
}) => {
    return (
        <div className={styles.card} onClick={onClick}>
            <div className={styles.userImageContainer}>
                {userImageUrl ? (
                    <img src={userImageUrl} alt={userName} className={styles.image} />
                ) : (
                    <div className={styles.placeholder}>
                        <BaseIcon name="FaUser" size={18} color="#4d2e2e" />
                    </div>
                )}
            </div>

            <div className={styles.content}>
                <h4 className={styles.userName}>{userName}</h4>
                <p className={styles.message}>{message}</p>

                <div className={styles.conversationBadge}>
                    <div className={styles.conversationImageContainer}>
                        {conversationImageUrl ? (
                            <img
                                src={conversationImageUrl}
                                alt={conversationName}
                                className={styles.conversationImage}
                            />
                        ) : (
                            <div className={styles.conversationPlaceholder}>
                                <BaseIcon name="BiSolidChat" size={20} color="#fff" />
                            </div>
                        )}
                    </div>
                    <span className={styles.conversationName}>{conversationName}</span>
                </div>
            </div>

            <div className={styles.rightContent}>
                <span className={styles.time}>{formatMessageTime(messageTime)}</span>
            </div>
        </div>
    );
};

export default DefaultLastMessageCard;