import React from "react";
import clsx from "clsx";
import styles from "./ResponseRatingField.module.scss";
import { ResponseRatingFieldProps } from "./types";
import { LuHeart, LuStar, LuThumbsUp } from "react-icons/lu";
import { IconType } from "react-icons";

const ResponseRatingField: React.FC<ResponseRatingFieldProps> = ({
  config,
  value,
  onChange,
  readOnly = false,
  className,
}) => {
  const selectedValue = (value as number) || 0;
  const scale = config.scale || {
    max: 5,
    icon: "star",
  };

  const iconMap: Record<string, IconType> = {
    star: LuStar,
    heart: LuHeart,
    thumb: LuThumbsUp,
  };

  const Icon = iconMap[scale.icon || "star"] || LuStar;
  const handleIconClick = (rating: number) => {
    if (readOnly) return;
    onChange?.(rating);
  };

  return (
    <div className={clsx(styles.fieldWrapper, className)}>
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
                    size={32}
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
