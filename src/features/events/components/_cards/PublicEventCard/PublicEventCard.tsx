// src/shared/components/card/event/PublicEventCard.tsx
import React, { useState } from "react";
import clsx from "clsx";
import styles from "./PublicEventCard.module.scss";
import type { PublicEventCardProps } from "./types";
import {
  resolveEventImageUrl,
  getEventLocation,
} from "@/features/events/helpers/eventData.helpers";
import { hashStringToIndex } from "@/shared/utils/string/hashString";
import images from "@/shared/utils/ui/images/images";
import {
  COMPLETED_GRADIENT,
  PUBLIC_EVENT_GRADIENTS,
} from "@/shared/constants/component/public-event.map.gradients";
import { formatPeriodLabel } from "@/shared/utils/date/formatDate";

/** conversor hex -> rgba (aceita #rgb, #rrggbb, com/sem '#') */
import {
  FaCalendar,
  FaCheck,
  FaEllipsisVertical,
  FaLocationDot,
} from "react-icons/fa6";

function hexToRgba(hex: string, alpha = 1) {
  if (!hex) return `rgba(0,0,0,${alpha})`;
  const h = hex.replace("#", "");
  let r = 0,
    g = 0,
    b = 0;
  if (h.length === 3) {
    r = parseInt(h[0] + h[0], 16);
    g = parseInt(h[1] + h[1], 16);
    b = parseInt(h[2] + h[2], 16);
  } else if (h.length === 6) {
    r = parseInt(h.slice(0, 2), 16);
    g = parseInt(h.slice(2, 4), 16);
    b = parseInt(h.slice(4, 6), 16);
  }
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

const PublicEventCard: React.FC<PublicEventCardProps> = ({
  event,
  colorIndex,
  onClick,
  onMenuClick,
  compact = false,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const gradientIndex =
    typeof colorIndex === "number"
      ? Math.abs(colorIndex) % PUBLIC_EVENT_GRADIENTS.length
      : hashStringToIndex(
          event.id ?? event.name ?? "x",
          PUBLIC_EVENT_GRADIENTS.length,
        );
  const baseGradient = PUBLIC_EVENT_GRADIENTS[gradientIndex];
  const isCompleted = event.status === "completed";
  const gradient = isCompleted ? COMPLETED_GRADIENT : baseGradient;
  const imageUrl = resolveEventImageUrl(event.image);
  const startIso = event.period?.startDate ?? null;
  const endIso = event.period?.endDate ?? null;
  const dateLabel = formatPeriodLabel(startIso, endIso);
  const locationLabel = getEventLocation(event);
  const handleMenuClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onMenuClick?.();
  };
  const titleColor = gradient.titleColor ?? gradient.border ?? "#0f172a";
  const shadowColor = hexToRgba(gradient.border ?? "#000", 0.14);
  const subtle = hexToRgba("#000", 0.04);
  const cardBoxShadow = `0 12px 40px ${shadowColor}, 0 4px 10px ${subtle}`;
  const handlePointerEnter = () => setIsHovered(true);
  const handlePointerLeave = () => setIsHovered(false);
  const handleFocus = () => setIsHovered(true);
  const handleBlur = () => setIsHovered(false);

  // estilo inline para o badge (usa a cor da borda do gradiente)
  const badgeBorderColor = gradient.border ?? "#be123c";
  const badgeStyle: React.CSSProperties = {
    borderColor: badgeBorderColor,
    boxShadow: `0 6px 18px ${hexToRgba(badgeBorderColor, 0.12)}`,
  };
  if (compact) {
    return (
      <article
        className={clsx(styles.card, styles.compact)}
        onClick={() => onClick?.()}
        role={onClick ? "button" : undefined}
        tabIndex={onClick ? 0 : undefined}
        onMouseEnter={handlePointerEnter}
        onMouseLeave={handlePointerLeave}
        onFocus={handleFocus}
        onBlur={handleBlur}
        style={{
          borderColor: isHovered ? gradient.border : "transparent",
          boxShadow: isHovered ? cardBoxShadow : undefined,
        }}
        aria-roledescription="public-event-card-compact"
      >
        <div className={styles.compactThumbnail}>
          {/* gradient atrás, dentro do thumbnail */}
          <div
            className={styles.compactThumbnailGradient}
            style={{
              background: gradient.background,
            }}
            aria-hidden
          />

          {/* badge de status (ex.: concluído) */}
          {isCompleted && (
            <div className={styles.statusBadge} style={badgeStyle} aria-hidden>
              <FaCheck size={12} color={gradient.border ?? "#ffffffff"} />
            </div>
          )}

          {/* conteúdo escalável dentro do thumbnail (imagem ou placeholder) */}
          <div className={styles.thumbnailInner}>
            {imageUrl ? (
              <img
                src={imageUrl}
                alt={event.name}
                className={styles.thumbnailImage}
              />
            ) : (
              <div className={styles.thumbnailPlaceholder}>
                <div className={styles.iconContainer}>
                  <img
                    src={images.event_images.logo.santaavalia_event_vector_icon}
                    alt="placeholder"
                    className={styles.placeholderIcon}
                  />
                </div>
              </div>
            )}
          </div>

          {/* opcional: menu pequeno dentro do thumbnail (se quiser) */}
          <button
            className={styles.thumbnailMenuButtonCompact}
            onClick={handleMenuClick}
            aria-label="Menu"
          >
            <FaEllipsisVertical size={14} color="#fff" />
          </button>
        </div>

        <div className={styles.compactInfo}>
          <div className={styles.compactHeader}>
            <h3
              className={styles.compactTitle}
              style={{
                color: titleColor,
              }}
            >
              {event.name}
            </h3>
          </div>

          <div className={styles.compactMeta}>
            {locationLabel && (
              <div className={styles.metaLargeItem}>
                <span>{locationLabel}</span>
              </div>
            )}
            <div className={styles.metaItem}>
              <span>
                {dateLabel.main}
                {dateLabel.sub ? ` • ${dateLabel.sub}` : ""}
              </span>
            </div>
          </div>
        </div>
      </article>
    );
  }

  // normal / vertical
  return (
    <article
      className={clsx(styles.card, styles.vertical)}
      onClick={() => onClick?.()}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onMouseEnter={handlePointerEnter}
      onMouseLeave={handlePointerLeave}
      onFocus={handleFocus}
      onBlur={handleBlur}
      style={{
        borderColor: isHovered ? gradient.border : "transparent",
        boxShadow: isHovered ? cardBoxShadow : undefined,
      }}
      aria-roledescription="public-event-card"
    >
      {/* THUMBNAIL wrapper (mantém height/clamp e overflow) */}
      <div className={styles.thumbnail}>
        {/* static gradient layer INSIDE the thumbnail */}
        <div
          className={styles.thumbnailGradient}
          style={{
            background: gradient.background,
          }}
        />

        {/* badge de status */}
        {isCompleted && (
          <div className={styles.statusBadge} style={badgeStyle} aria-hidden>
            <FaCheck size={14} color={gradient.border ?? "#fff"} />
          </div>
        )}

        {/* inner content mantém a imagem com tamanho correto */}
        <div className={styles.thumbnailInner}>
          {imageUrl ? (
            <img
              src={imageUrl}
              alt={event.name}
              className={styles.thumbnailImage}
            />
          ) : (
            <div className={styles.thumbnailPlaceholder}>
              <div className={styles.iconContainer}>
                <img
                  src={images.event_images.logo.santaavalia_event_vector_icon}
                  alt="placeholder"
                  className={styles.placeholderIcon}
                />
              </div>
            </div>
          )}
        </div>

        <button
          className={styles.thumbnailMenuButton}
          onClick={handleMenuClick}
          aria-label="Menu"
        >
          <FaEllipsisVertical size={18} color="#fff" />
        </button>
      </div>

      {/* Info */}
      <div className={styles.info}>
        <h3
          className={styles.title}
          title={event.name}
          style={{
            color: titleColor,
          }}
        >
          {event.name}
        </h3>

        <div className={styles.details}>
          {locationLabel && (
            <div className={styles.localDetail}>
              <FaLocationDot size={14} color="#64748b" />
              <span>{locationLabel}</span>
            </div>
          )}

          <div className={styles.detailItem}>
            <FaCalendar size={14} color="#64748b" />
            <span>
              {dateLabel.main}
              {dateLabel.sub ? ` • ${dateLabel.sub}` : ""}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
};
export default PublicEventCard;
