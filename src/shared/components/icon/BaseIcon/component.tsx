import React, { CSSProperties } from "react";
import * as Fa6Icons from "react-icons/fa6";
import * as HiIcons from "react-icons/hi2";
import * as PiIcons from "react-icons/pi";
import * as MdIcons from "react-icons/md";
import * as TbIcons from "react-icons/tb";
import * as IoIosIcons from "react-icons/io";
import * as RiIcons from "react-icons/ri";
import * as LucideIcons from "react-icons/lu";
import * as BiIcons from "react-icons/bi";
import * as GoIcons from "react-icons/go";
import * as ImIcons from "react-icons/im";
import clsx from "clsx";
import styles from "./BaseIcon.module.scss";

export type IconVariantMap = "outline" | "solid";

export interface BaseIconProps {
  name: string;
  variant?: IconVariantMap;
  size?: number;
  color?: string;
  hoverColor?: string;
  hasHover?: boolean;
  className?: string;
  style?: CSSProperties;
  ariaLabel?: string;
  title?: string;
  [key: string]: any;
}

const iconPacks: Record<string, any> = {
  Fa: Fa6Icons,
  Hi: HiIcons,
  Pi: PiIcons,
  Md: MdIcons,
  Tb: TbIcons,
  Io: IoIosIcons,
  Ri: RiIcons,
  Lu: LucideIcons,
  Bi: BiIcons,
  Go: GoIcons,
  Im: ImIcons,
};

const variantPrefixes: Record<string, Record<string, string>> = {
  Hi: {
    outline: "HiOutline",
    solid: "HiSolid",
  },
};

const getIconPackAndName = (name: string, variant?: IconVariantMap) => {
  if (!name || name.length < 2) return { pack: null, iconName: name };
  const prefix = name.slice(0, 2);
  const pack = iconPacks[prefix] ?? null;
  let iconNameToUse = name;

  if (variant && variantPrefixes[prefix]) {
    const baseName = name.replace(/^.*?(?=[A-Z])/, "");
    const pref = variantPrefixes[prefix][variant];
    const candidate = `${pref}${baseName}`;
    if (pack && pack[candidate]) iconNameToUse = candidate;
  }
  return { pack, iconName: iconNameToUse };
};

const BaseIcon: React.FC<BaseIconProps> = ({
  name,
  variant,
  size = 20,
  color,
  hoverColor,
  hasHover = false,
  className,
  style,
  ariaLabel,
  title,
  ...rest
}) => {
  const { pack, iconName } = getIconPackAndName(name, variant);
  if (!pack || !iconName || !pack[iconName]) {
    // fallback silencioso (pode trocar por um SVG genérico)
    // console.warn(`[BaseIcon] ícone não encontrado: ${iconName}`);
    return null;
  }
  const IconComponent = pack[iconName];

  // injeta variáveis CSS caso props color/hoverColor tenham sido passadas
  const wrapperStyle: React.CSSProperties = {
    ...style,
    ...(color ? ({ ["--icon-color" as any]: color } as React.CSSProperties) : {}),
    ...(hoverColor ? ({ ["--icon-hover-color" as any]: hoverColor } as React.CSSProperties) : {}),
  };

  return (
    <span
      role={ariaLabel ? "img" : undefined}
      aria-label={ariaLabel}
      title={title}
      className={clsx(styles.iconWrapper, { [styles.hasHover]: hasHover }, className)}
      style={wrapperStyle}
      {...rest}
    >
      <IconComponent size={size} color="currentColor" />
    </span>
  );
};

export default BaseIcon;
