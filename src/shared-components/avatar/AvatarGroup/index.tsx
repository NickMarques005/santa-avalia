import { AvatarGroupMember } from "@/types/components/AvatarTypes";
import styles from "./styles.module.css";
import { BaseIcon } from "@/shared-components/icon/BaseIcon";

interface AvatarGroupProps {
    members: AvatarGroupMember[];
    maxVisible?: number;
    label?: string;
}

export const AvatarGroup = ({
    members,
    maxVisible = 3,
    label
}: AvatarGroupProps) => {
    const visibleMembers = members.slice(0, maxVisible);
    const extraCount = members.length - maxVisible;
    const hasExtra = extraCount > 0;

    const containerWidth = `${(visibleMembers.length + (hasExtra ? 1 : 0)) * 23 + 17}px`;

    const finalLabel = label
        ? label
        : members.length === 1
            ? "1 membro"
            : `${members.length} membros`;

    return (
        <div className={styles.membersWrapper}>
            <div className={styles.avatarsContainer} style={{ width: containerWidth }}>
                {visibleMembers.map((member, index) => (
                    <div
                        key={member._id}
                        className={styles.avatarWrapper}
                        style={{
                            left: `${index * 23}px`,
                            zIndex: `${index + 1}`
                        }}
                    >
                        {member.avatar ? (
                            <img
                                src={member.avatar}
                                alt={member.name}
                                className={styles.avatarImage}
                            />
                        ) : (
                            <div
                                className={styles.avatarPlaceholder}
                                style={{ backgroundColor: member.color || "#bbb" }}
                            >
                                <BaseIcon name="FaUserLarge" size={16} color="#fff" />
                            </div>
                        )}
                    </div>
                ))}

                {hasExtra && (
                    <div
                        className={styles.avatarWrapper}
                        style={{ left: `${visibleMembers.length * 23}px`, zIndex: `${visibleMembers.length + 1}` }}
                    >
                        <div className={styles.extraAvatar}>+{extraCount}</div>
                    </div>
                )}
            </div>

            <span className={styles.membersText}>{finalLabel}</span>
        </div>
    );
};