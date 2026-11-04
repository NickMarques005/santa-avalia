import React from "react";
import clsx from "clsx";
import styles from "./PageSectionCard.module.scss";
import { PageSectionCardProps } from "./types";

// Expande o shorthand de `padding` (1 a 4 valores, como no CSS) nas variáveis por
// lado que o header e o conteúdo consomem — o card em si fica sem padding pro
// divider poder ocupar a largura inteira.
const toPaddingVars = (padding: string): React.CSSProperties => {
  const [top, right = top, bottom = top, left = right] =
    padding.match(/[^\s(]+(?:\([^)]*\))?/g) ?? [];

  return {
    "--psc-pad-top": top,
    "--psc-pad-right": right,
    "--psc-pad-bottom": bottom,
    "--psc-pad-left": left,
  } as React.CSSProperties;
};

const PageSectionCard: React.FC<PageSectionCardProps> = ({
  children,
  title,
  description,
  icon: Icon,
  iconSize = 18,
  showIconWrapper = true,
  iconColor,
  alignDescriptionWithTitle = false,
  headerRight,
  hasDivider = true,
  variant = "default",
  className,
  contentClassName,
  headerClassName,
  style,
  padding,
}) => {
  const hasHeader = !!(title || description || headerRight);

  const inlineStyle: React.CSSProperties = {
    ...style,
    ...(padding ? toPaddingVars(padding) : {}),
  };

  const iconStyle: React.CSSProperties | undefined = iconColor
    ? { color: iconColor }
    : undefined;

  // Recuo do subtítulo = largura do ícone + gap do título (0.625rem); no wrapper o
  // tamanho é o do quadrado (34px), sem wrapper é o próprio `iconSize`.
  const descriptionStyle: React.CSSProperties | undefined =
    alignDescriptionWithTitle && Icon
      ? ({
          "--psc-description-indent": `calc(${showIconWrapper ? "34px" : `${iconSize}px`} + 0.625rem)`,
        } as React.CSSProperties)
      : undefined;

  return (
    <div className={clsx(styles.card, styles[`variant-${variant}`], className)} style={inlineStyle}>
      {hasHeader && (
        <div className={clsx(styles.header, headerClassName, hasDivider && styles.headerDivider)}>
          <div className={styles.headerLeft}>
            {title && (
              <h3 className={styles.title}>
                {Icon && (
                  showIconWrapper ? (
                    <div className={styles.iconWrapper} style={iconStyle}>
                      <Icon size={iconSize} color="currentColor" />
                    </div>
                  ) : (
                    <span className={styles.flatIcon} style={iconStyle}>
                      <Icon size={iconSize} color="currentColor" />
                    </span>
                  )
                )}
                <span>{title}</span>
              </h3>
            )}
            {description && (
              <p
                className={clsx(
                  styles.description,
                  alignDescriptionWithTitle && Icon && styles.descriptionAligned,
                )}
                style={descriptionStyle}
              >
                {description}
              </p>
            )}
          </div>

          {headerRight && (
            <div className={styles.headerRight}>{headerRight}</div>
          )}
        </div>
      )}

      <div className={clsx(styles.content, contentClassName)}>
        {children}
      </div>
    </div>
  );
};

export default PageSectionCard;