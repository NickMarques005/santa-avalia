import { useMemo } from "react";
import clsx from "clsx";
import { FaRegUser } from "react-icons/fa";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import { getPresenceAvatarColor } from "@/shared/utils/ui/colors/getPresenceAvatarColor";
import styles from "./CollaboratorStack.module.scss";
import { CollaboratorStackProps } from "./types";

const MAX_VISIBLE_AVATARS = 3;

// Presença de página (nível 1, RDN de Colaboração §2/§3.4) — "Você e mais N
// estão editando" na toolbar. Diferente do ObjectPresenceBadge (que mostra
// quem está em CADA card), este resume "quem está editando algo agora, em
// qualquer lugar da página" — e aparece tanto pra quem está editando quanto
// pra quem só está visualizando (o próprio botão "Editar Sessões" não gate-ia
// mais este componente).
//
// Só faz sentido mostrar isso quando há OUTRA pessoa presente/editando junto
// — "Você está nesta página" sozinho é ruído (óbvio pra quem já está lá), não
// sinal de colaboração. Por isso o componente inteiro some sempre que
// `otherActors` está vazio, mesmo com isSelfActive=true; `isSelfActive` só
// entra na composição do rótulo quando já há pelo menos +1 outro ator.
const CollaboratorStack: React.FC<CollaboratorStackProps> = ({
  otherActors,
  isSelfActive,
  verb = "editando",
  className,
}) => {
  const label = useMemo(() => {
    if (isSelfActive) {
      if (otherActors.length === 1) return `Você e ${otherActors[0].name} estão ${verb}`;
      return `Você e mais ${otherActors.length} membros estão ${verb}`;
    }
    if (otherActors.length === 1) return `${otherActors[0].name} está ${verb}`;
    return `${otherActors.length} membros estão ${verb}`;
  }, [otherActors, isSelfActive, verb]);

  if (otherActors.length === 0) return null;

  const visible = otherActors.slice(0, MAX_VISIBLE_AVATARS);
  const overflow = otherActors.length - visible.length;
  const title = [...(isSelfActive ? ["Você"] : []), ...otherActors.map((actor) => actor.name)].join(
    ", ",
  );

  return (
    <div className={clsx(styles.wrap, className)} title={title}>
      <div className={styles.avatars}>
        {visible.map((actor, index) => {
          const color = getPresenceAvatarColor(actor.id);
          return (
            <span
              key={actor.id}
              className={styles.avatarPulse}
              style={{ color, zIndex: visible.length - index }}
            >
              <AvatarWrap
                src={actor.avatar}
                alt={actor.name}
                icon={FaRegUser}
                shape="circle"
                size={22}
                color={color}
                className={styles.avatar}
              />
            </span>
          );
        })}
        {overflow > 0 && <span className={styles.overflow}>+{overflow}</span>}
      </div>

      <span className={styles.label}>{label}</span>
    </div>
  );
};

export default CollaboratorStack;
