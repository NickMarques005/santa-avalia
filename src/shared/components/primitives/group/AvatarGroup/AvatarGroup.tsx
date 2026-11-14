import clsx from "clsx";
import { AvatarGroupProps, AvatarGroupItem } from "./types";
import styles from "./AvatarGroup.module.scss";
import { AvatarGroupMember } from "@/shared/types/components/avatar.types";
import { FaUser } from "react-icons/fa";

const isMemberObject = (item: AvatarGroupItem): item is AvatarGroupMember =>
  typeof item !== "string";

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

// Placeholder genérico usado quando não há dados individuais de membro
// (apenas um total numérico, ex: memberCount do backend sem avatars).
const buildGenericMember = (index: number): AvatarGroupMember => ({
  id: `avatar-generic-${index}`,
  name: "",
  avatar: undefined,
});

const AvatarGroup: React.FC<AvatarGroupProps> = ({
  members,
  count,
  scheme = "gray",
  variant = "filled",
  maxVisible = 3,
  label,
  hasLabel = true,
  size = 40,
  singleMemberLabel = "membro",
  multipleMembersLabel = "membros",
  noMembersLabel,
  style,
  labelClassName,
  fallbackIcon: FallbackIcon = FaUser,
}) => {
  const variantClassName = clsx(styles[`scheme-${scheme}`], styles[`variant-${variant}`]);
  const hasRealMembers = !!members && members.length > 0;

  // total de membros considerado para label/"+N": count tem prioridade
  // quando fornecido (é a fonte mais confiável quando não há avatars),
  // senão cai para members.length.
  const totalCount = count ?? members?.length ?? 0;

  // Lista normalizada para renderização dos avatares visíveis:
  // - se há members reais, usa eles (comportamento inalterado)
  // - senão, se há count > 0, gera placeholders genéricos suficientes
  //   para preencher os slots visíveis (maxVisible), sem depender de
  //   nenhuma imagem/objeto de membro real
  const normalizedMembers: AvatarGroupMember[] = hasRealMembers
    ? members!.map(normalizeMember)
    : Array.from({ length: Math.min(totalCount, maxVisible) }, (_, i) =>
        buildGenericMember(i),
      );

  const overlap = size * 0.575;
  const visibleMembers = normalizedMembers.slice(0, maxVisible);
  const extraCount = totalCount - visibleMembers.length;
  const hasExtra = extraCount > 0;
  const containerWidth = `${(visibleMembers.length + (hasExtra ? 1 : 0)) * overlap + size * 0.425}px`;

  const finalLabel = (() => {
    if (label !== undefined) return label;
    if (totalCount === 0) {
      return noMembersLabel ?? ""; // se não tiver, retorna string vazia
    }
    if (totalCount === 1) {
      return `1 ${singleMemberLabel}`;
    }
    return `${totalCount} ${multipleMembersLabel}`;
  })();

  if (totalCount === 0 && !hasRealMembers) {
    return hasLabel && finalLabel ? (
      <div className={clsx(styles.membersWrapper, variantClassName)} style={style}>
        <span className={clsx(styles.membersText, labelClassName)}>
          {finalLabel}
        </span>
      </div>
    ) : null;
  }

  return (
    <div className={clsx(styles.membersWrapper, variantClassName)} style={style}>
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
                style={
                  member.color ? { backgroundColor: member.color } : undefined
                }
              >
                <FallbackIcon
                  size={size * 0.4}
                  color={member.color ? "#fff" : undefined}
                />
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
