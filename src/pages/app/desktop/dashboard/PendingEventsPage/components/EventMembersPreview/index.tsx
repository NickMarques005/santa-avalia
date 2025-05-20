// components/EventMembersPreview.tsx
import { BaseIcon } from "@/shared-components/icon/BaseIcon";
import styles from "./styles.module.css";
import { UserData } from "@/types/user/UserTypes";
import { UserRole } from "@/types/auth/UserRoleTypes";

interface EventMembersPreviewProps {
    members: UserData[];
}

const EventMembersPreview = ({ members }: EventMembersPreviewProps) => {
    const visibleMembers = members.slice(0, 3);
    const extraCount = members.length > 3 ? members.length - 3 : 0;
    const hasExtra = members.length > 3;

    const containerWidth = `${(visibleMembers.length + (hasExtra ? 1 : 0)) * 23 + 17}px`;

    const membersLabel = members.length === 1
        ? "1 Membro participando do evento"
        : `${!hasExtra ? members.length : ""} Membros participando do evento`;

    const memberAvatarColor = (memberRole: UserRole) => {
        switch(memberRole){
            case "administrador":
                return "#3750ac";
            case "avaliador":
                return "#ba5c5c";
            case "gerente":
                return "#aa3850";
            default:
                return "#c5c5c5";
        }
    }

    return (
        <div className={styles.membersWrapper}>
            <div
                className={styles.avatarsContainer}
                style={{ width: containerWidth }}
            >
                {visibleMembers.map((member, index) => (
                    <div
                        className={styles.avatarWrapper}
                        key={member._id}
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
                                style={{
                                    backgroundColor: memberAvatarColor(member.role)
                                }}>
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

            <span className={styles.membersText}>{membersLabel}</span>
        </div>
    );
};

export default EventMembersPreview;
