import clsx from "clsx";
import { AvatarGroupProps, AvatarGroupItem } from "./types";
import styles from "./AvatarGroup.module.scss";
import { FaUserLarge } from "react-icons/fa6";
import { AvatarGroupMember } from "@/shared/types/components/avatar.types";

const isMemberObject = (item: AvatarGroupItem): item is AvatarGroupMember =>
  typeof item !== "string";

// Normaliza string[] (URLs puras) e AvatarGroupMember[] para um único
// shape interno. Quando o item é só uma URL, usa a própria URL (ou o
// índice como fallback) como key — aceitável porque o grupo é
// decorativo e não reordena dinamicamente.
const normalizeMember = (
  item: AvatarGroupItem,
  index: number,
): AvatarGroupMember => {
  if (isMemberObject(item)) return item;
  return {
    id: item || `avatar-${index}`,
    name: "",
    avatar: item || undefined,
  };
};

const AvatarGroup: React.FC<AvatarGroupProps> = ({
  members,
  maxVisible = 3,
  label,
  hasLabel = true,
  size = 40,
  singleMemberLabel = "membro",
  multipleMembersLabel = "membros",
  noMembersLabel,
  style,
  labelClassName,
}) => {
  const normalizedMembers = members.map(normalizeMember);

  const overlap = size * 0.575;
  const visibleMembers = normalizedMembers.slice(0, maxVisible);
  const extraCount = normalizedMembers.length - maxVisible;
  const hasExtra = extraCount > 0;
  const containerWidth = `${(visibleMembers.length + (hasExtra ? 1 : 0)) * overlap + size * 0.425}px`;

  const finalLabel = (() => {
    if (label !== undefined) return label;
    const count = normalizedMembers.length;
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
        style={{
          width: containerWidth,
          height: size,
        }}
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
                <FaUserLarge size={size * 0.4} color="#fff" />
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
              style={{
                width: size,
                height: size,
                fontSize: size * 0.35,
              }}
            >
              +{extraCount}
            </div>
          </div>
        )}
      </div>

      {finalLabel && hasLabel && (
        <span className={clsx(styles.membersText, labelClassName)}>
          {finalLabel}
        </span>
      )}
    </div>
  );
};

export default AvatarGroup;