import { CSSProperties } from "react";
import { getInitials } from "@/shared/utils/string/getInitials";
import styles from "./InitialsAvatar.module.scss";
import { InitialsAvatarProps } from "./types";

// Avatar sem foto: iniciais sobre cor suave, no padrão dos fallbacks do app
const InitialsAvatar = ({ name, color, size, className }: InitialsAvatarProps) => (
  <span
    className={`${styles.avatar} ${className ?? ""}`}
    style={{ background: color, "--avatar-size": `${size}px` } as CSSProperties}
  >
    {getInitials(name)}
  </span>
);

export default InitialsAvatar;
