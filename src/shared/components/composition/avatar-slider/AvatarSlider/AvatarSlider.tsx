import React from "react";
import clsx from "clsx";
import { FaUser } from "react-icons/fa";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
import AvatarCornerBadge, { AVATAR_BADGE_PRESETS } from "@/shared/components/primitives/avatar/AvatarCornerBadge";
import styles from "./AvatarSlider.module.scss";
import { AvatarSliderProps } from "./types";

// Trilho horizontal de avatares com legenda (nome + caption) e status
// opcional — usado onde precisamos listar pessoas (equipe, avaliadores etc.)
// de forma compacta e rolável, com um item final "+N" pra ver o restante.
const AvatarSlider: React.FC<AvatarSliderProps> = ({
  items,
  maxVisible = 5,
  avatarSize = 38,
  seeMoreLabel = "Ver mais",
  onSeeMore,
  className,
  avatarScheme = "white",
  avatarVariant = "filled",
}) => {
  const visible = items.slice(0, maxVisible);
  // `status` é atalho para os presets (selo menor, como sempre foi); `badge` explícito tem prioridade.
  const badgeOf = (item: (typeof items)[number]) =>
    item.badge ?? (item.status ? { ...AVATAR_BADGE_PRESETS[item.status], size: 15, iconSize: 9 } : undefined);
  const extraCount = items.length - visible.length;

  return (
    <div className={clsx(styles.slider, className)}>
      {visible.map((item) => {
        const badge = badgeOf(item);
        return (
          <div key={item.id} className={styles.item} title={item.name}>
            <span className={styles.avatarWrap}>
              <AvatarWrap
                src={item.avatar}
                alt={item.name}
                icon={FaUser}
                shape="circle"
                size={avatarSize}
                scheme={avatarScheme}
                variant={avatarVariant}
              />
              {badge && <AvatarCornerBadge {...badge} />}
            </span>
            <span className={styles.name}>{item.name}</span>
            {item.caption && <span className={styles.caption}>{item.caption}</span>}
          </div>
        );
      })}

      {extraCount > 0 && (
        <button type="button" className={styles.item} onClick={onSeeMore}>
          <span className={styles.extra}>+{extraCount}</span>
          <span className={styles.caption}>{seeMoreLabel}</span>
        </button>
      )}
    </div>
  );
};

export default AvatarSlider;
