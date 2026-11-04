import React from "react";
import clsx from "clsx";
import { LuCheck } from "react-icons/lu";
import { FaUser } from "react-icons/fa";
import AvatarWrap from "@/shared/components/primitives/avatar/AvatarWrap";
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
  const extraCount = items.length - visible.length;

  return (
    <div className={clsx(styles.slider, className)}>
      {visible.map((item) => (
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
            {item.status && (
              <span
                className={clsx(styles.status, styles[`status-${item.status}`])}
              >
                {item.status === "done" && <LuCheck size={9} color="#fff" />}
              </span>
            )}
          </span>
          <span className={styles.name}>{item.name}</span>
          {item.caption && <span className={styles.caption}>{item.caption}</span>}
        </div>
      ))}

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
