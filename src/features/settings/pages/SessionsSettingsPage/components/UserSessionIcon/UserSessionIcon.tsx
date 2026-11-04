import { FC } from "react";
import clsx from "clsx";
import { IconType } from "react-icons";
import { LuCircleHelp, LuMonitor, LuSmartphone, LuTablet } from "react-icons/lu";
import { UserSessionDeviceType } from "@/features/user/types/session.types";
import { UserSessionIconProps } from "./types";
import styles from "./UserSessionIcon.module.scss";

const ICONS: Record<UserSessionDeviceType, IconType> = {
  desktop: LuMonitor,
  mobile: LuSmartphone,
  tablet: LuTablet,
  unknown: LuCircleHelp,
};

const UserSessionIcon: FC<UserSessionIconProps> = ({ deviceType, highlighted = false }) => {
  const Icon = ICONS[deviceType];

  return (
    <div className={clsx(styles.tile, highlighted && styles.highlighted)} aria-hidden>
      <Icon size={20} />
    </div>
  );
};

export default UserSessionIcon;
