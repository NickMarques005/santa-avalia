import React from "react";
import clsx from "clsx";
import styles from "./ResponseRatingField.module.scss";
import { ResponseRatingFieldProps } from "./types";
import { LuHeart, LuStar, LuThumbsUp } from "react-icons/lu";
import { IconType } from "react-icons";
import { getThemeColor } from "@/features/form-builder/constants/form.theme.map.colors";

const ResponseRatingField: React.FC<ResponseRatingFieldProps> = ({
  config,
  value,
  onChange,
  readOnly = false,
  className,
  themeColor = "blue",
}) => {
  const selectedValue = (value as number) || 0;
  const scale = config.scale || {
    max: 5,
    icon: "star",
  };
  const themeColorHex = getThemeColor(themeColor);

  const iconMap: Record<string, IconType> = {
    star: LuStar,
    heart: LuHeart,
    thumb: LuThumbsUp,
  };

  const Icon = iconMap[scale.icon || "star"] || LuStar;
  const handleIconClick = (rating: number) => {
    if (readOnly) return;
    // Clicar de novo na nota marcada desfaz a resposta.
    onChange?.(rating === selectedValue ? undefined : rating);
  };

  return (
    <div
      className={clsx(styles.fieldWrapper, className)}
      style={{ "--theme-color": themeColorHex } as React.CSSProperties}
    >
      <div className={styles.ratingIcons}>
        {Array.from(
          {
            length: scale.max,
          },
          (_, i) => {
            const rating = i + 1;
            const isSelected = rating <= selectedValue;
            return (
              <button
                key={rating}
                type="button"
                onClick={() => handleIconClick(rating)}
                disabled={readOnly}
                className={clsx(
                  styles.ratingIcon,
                  isSelected && styles.selected,
                  readOnly && styles.readOnly,
                )}
                aria-label={`Avaliação ${rating} de ${scale.max}`}
              >
                {Icon && (
                  <Icon
                    color={isSelected ? "currentColor" : "none"}
                  />
                )}
              </button>
            );
          },
        )}
      </div>
    </div>
  );
};
export default ResponseRatingField;
