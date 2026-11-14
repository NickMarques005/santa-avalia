import { useMemo } from "react";
import clsx from "clsx";
import { FaRegUser } from "react-icons/fa";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import { getPresenceAvatarColor } from "@/shared/utils/ui/colors/getPresenceAvatarColor";
import styles from "./ObjectPresenceBadge.module.scss";
import { ObjectPresenceBadgeProps } from "./types";
import type { CollaborationEntry } from "@/shared/types/collaboration/collaboration.types";

const defaultLabelRenderer = (entry: CollaborationEntry<string, string>) =>
  `${entry.actor.name} está editando`;

// Indicador estilo Google Forms/Docs — "Fulano está editando", flutuando em
// cima do card do objeto (sessão, projeto, membro...). Cada usuário vira um
// chip com avatar (cor fixa por usuário, entre 10 opções) empilhado sobre os
// demais; o grupo se abre ao passar o mouse para ler todos os nomes. Some
// sozinho quando `entries` fica vazio.
const ObjectPresenceBadge = <
  TTargetType extends string = string,
  TField extends string = string,
>({
  entries,
  className,
  labelRenderer = defaultLabelRenderer,
}: ObjectPresenceBadgeProps<TTargetType, TField>) => {
  // Um usuário pode aparecer em mais de uma entry (ex: editando o título e,
  // em outra aba, a descrição) — aqui só importa "quem", não "o quê".
  const actors = useMemo(() => {
    const seen = new Map<string, CollaborationEntry<TTargetType, TField>>();
    entries.forEach((entry) => {
      if (!seen.has(entry.actor.id)) seen.set(entry.actor.id, entry);
    });
    return Array.from(seen.values());
  }, [entries]);

  if (actors.length === 0) return null;

  return (
    <div className={clsx(styles.stack, className)}>
      {actors.map((entry, index) => {
        const { actor } = entry;
        const color = getPresenceAvatarColor(actor.id);
        return (
          <span key={actor.id} className={styles.chip} style={{ zIndex: actors.length - index }}>
            <span className={styles.avatarPulse} style={{ color }}>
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
            <span className={styles.chipLabel}>{labelRenderer(entry)}</span>
          </span>
        );
      })}
    </div>
  );
};

export default ObjectPresenceBadge;
