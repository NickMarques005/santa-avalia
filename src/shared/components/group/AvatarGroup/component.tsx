import { AvatarGroupProps } from "./types";
import styles from "./AvatarGroup.module.scss";
import BaseIcon from "@/shared/components/icon/BaseIcon";

const AvatarGroup: React.FC<AvatarGroupProps> = ({
    members,
    maxVisible = 3,
    label,
    size = 40,
    singleMemberLabel = "membro",
    multipleMembersLabel = "membros",
    noMembersLabel,
    style
}) => {
    const overlap = size * 0.575;

    const visibleMembers = members.slice(0, maxVisible);
    const extraCount = members.length - maxVisible;
    const hasExtra = extraCount > 0;

    const containerWidth = `${(visibleMembers.length + (hasExtra ? 1 : 0)) * overlap + size * 0.425}px`;

    const finalLabel = (() => {
        if (label !== undefined) return label;

        const count = members.length;

        if (count === 0) {
            return noMembersLabel ?? ""; // se não tiver, retorna string vazia
        }

        if (count === 1) {
            return `1 ${singleMemberLabel}`;
        }

        return `${count} ${multipleMembersLabel}`;
    })();

    return (
        <div className={styles.membersWrapper} style={style}>
            <div
                className={styles.avatarsContainer}
                style={{ width: containerWidth, height: size }}
            >
                {visibleMembers.map((member, index) => (
                    <div
                        key={member.id}
                        className={styles.avatarWrapper}
                        style={{
                            left: `${index * overlap}px`,
                            zIndex: `${index + 1}`,
                            width: size,
                            height: size,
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
                                style={{
                                    backgroundColor: member.color || "#bbb",
                                    width: size,
                                    height: size,
                                }}
                            >
                                <BaseIcon name="FaUserLarge" size={size * 0.4} color="#fff" />
                            </div>
                        )}
                    </div>
                ))}

                {hasExtra && (
                    <div
                        className={styles.avatarWrapper}
                        style={{
                            left: `${visibleMembers.length * overlap}px`,
                            zIndex: `${visibleMembers.length + 1}`,
                            width: size,
                            height: size,
                        }}
                    >
                        <div
                            className={styles.extraAvatar}
                            style={{ width: size, height: size, fontSize: size * 0.35 }}
                        >
                            +{extraCount}
                        </div>
                    </div>
                )}
            </div>

            {finalLabel && <span className={styles.membersText}>{finalLabel}</span>}
        </div>
    );
};

export default AvatarGroup;