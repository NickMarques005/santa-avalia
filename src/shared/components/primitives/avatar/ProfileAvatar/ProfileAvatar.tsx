import React from "react";
import styles from "./ProfileAvatar.module.scss";
import { ProfileAvatarProps } from "./types";
import { normalizeSize } from "@/shared/utils/ui/size/componentSize";
import { FaUser } from "react-icons/fa6";

const ProfileAvatar: React.FC<ProfileAvatarProps> = ({
  avatarImage,
  size = 44,
  backgroundColor = "#880e39",
  iconColor = "#fff",
  boxShadow,
}: ProfileAvatarProps) => {
  const normalized = normalizeSize(size);
  const cssSize = normalized.css;
  const pxSize = normalized.px; // número em px

  const baseForIcon = Number.isFinite(pxSize) ? pxSize : 44;
  const iconSize = Math.max(8, Math.round(baseForIcon * 0.4));
  const avatarStyle: React.CSSProperties = {
    width: cssSize,
    height: cssSize,
    background: backgroundColor,
    boxShadow: boxShadow || undefined,
    borderRadius: "50%",
    overflow: "hidden",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
  };
  const imgStyle: React.CSSProperties = {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    display: "block",
  };
  return (
    <div className={styles.avatarContainer} style={avatarStyle}>
      {avatarImage ? (
        <img
          src={avatarImage}
          alt="Avatar"
          className={styles.avatarImage}
          style={imgStyle}
        />
      ) : (
        <div
          className={styles.defaultAvatar}
          aria-hidden
          style={{
            width: cssSize,
            height: cssSize,
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <FaUser
            size={iconSize}
            color={iconColor}
            style={{
              borderRadius: "50%",
            }}
          />
        </div>
      )}
    </div>
  );
};

export default ProfileAvatar;
