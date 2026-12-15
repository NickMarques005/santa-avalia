import { useMemo } from "react";
import clsx from "clsx";
import { FaRegUser } from "react-icons/fa";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import { getPresenceAvatarColor } from "@/shared/utils/ui/colors/getPresenceAvatarColor";
import styles from "./CollaboratorStack.module.scss";
import { CollaboratorStackProps } from "./types";

const MAX_VISIBLE_AVATARS = 3;

// Presença de página: grupo compacto de avatares de quem mais está aqui agora. O texto ("Ana está
// editando") fica só no tooltip/aria-label para não ocupar espaço na toolbar. Some quando não há
// outra pessoa: "você está nesta página" sozinho é ruído.
const CollaboratorStack: React.FC<CollaboratorStackProps> = ({
  otherActors,
  isSelfActive,
  verb = "editando",
  size = 24,
  className,
}) => {
  const label = useMemo(() => {
    const names = otherActors.map((actor) => actor.name);
    const who = names.length === 1 ? `${names[0]} está` : `${names.slice(0, -1).join(", ")} e ${names.at(-1)} estão`;
    return `${who} ${verb}${isSelfActive ? " com você" : ""}`;
  }, [otherActors, isSelfActive, verb]);

  if (otherActors.length === 0) return null;

  const visible = otherActors.slice(0, MAX_VISIBLE_AVATARS);
  const overflow = otherActors.length - visible.length;

  return (
    <div className={clsx(styles.wrap, className)} title={label} aria-label={label} role="status">
      {visible.map((actor, index) => {
        const color = getPresenceAvatarColor(actor.id);
        return (
          <span key={actor.id} className={styles.avatarPulse} style={{ color, zIndex: visible.length - index }}>
            <AvatarWrap
              src={actor.avatar}
              alt={actor.name}
              icon={FaRegUser}
              shape="circle"
              size={size}
              color={color}
              className={styles.avatar}
            />
          </span>
        );
      })}
      {overflow > 0 && (
        <span className={styles.overflow} style={{ width: size, height: size }}>
          +{overflow}
        </span>
      )}
    </div>
  );
};

export default CollaboratorStack;
