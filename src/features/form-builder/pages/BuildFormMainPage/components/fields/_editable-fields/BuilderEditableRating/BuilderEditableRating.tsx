import React from "react";
import clsx from "clsx";
import { IconType } from "react-icons";
import { LuHeart, LuStar, LuThumbsUp } from "react-icons/lu";
import styles from "./BuilderEditableRating.module.scss";
import { BuilderEditableRatingProps } from "./types";
import MiniPreviewContainer from "../MiniPreviewContainer";
import BuilderConfigDropdown from "../BuilderConfigDropdown";
import { RatingIconType } from "@/shared/types/features/rating/rating.types";
import { SelectDropdownOption } from "@/shared/types/components/dropdown.types";

const RATING_ICON_MAP: Record<string, IconType> = {
  star: LuStar,
  heart: LuHeart,
  thumb: LuThumbsUp,
};

const iconOptions: SelectDropdownOption<RatingIconType>[] = [
  { value: "star", label: "Estrela", icon: LuStar },
  { value: "heart", label: "Coração", icon: LuHeart },
  { value: "thumb", label: "Like", icon: LuThumbsUp },
];

const numberOptions = Array.from({ length: 10 }, (_, i) => ({
  value: String(i + 1),
  label: `${i + 1} ${i === 0 ? "ícone" : "ícones"}`,
}));

const BuilderEditableRating: React.FC<BuilderEditableRatingProps> = ({
  scale,
  onScaleChange,
  disabled = false,
  className,
  themeColor = "blue",
}) => {
  const RatingIcon = RATING_ICON_MAP[scale.icon ?? "star"] ?? LuStar;

  if (disabled) {
    return (
      <div className={clsx(styles.ratingPreview, className)}>
        <div className={styles.ratingIcons}>
          {Array.from({ length: scale.max }, (_, i) => (
            <RatingIcon
              key={i}
              size={28}
              className={clsx(styles.ratingIcon, "theme-field-icon-color")}
              color="currentColor"
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={clsx(styles.ratingBuilder, className)}>
      <div className={styles.configSection}>
        <BuilderConfigDropdown
          label="Número de ícones:"
          labelIcon={LuStar}
          options={numberOptions}
          value={String(scale.max)}
          onChange={(value) =>
            onScaleChange?.({ ...scale, max: Number(value) })
          }
          themeColor={themeColor}
        />

        <BuilderConfigDropdown<RatingIconType>
          label="Tipo de ícone:"
          labelIcon={LuStar}
          options={iconOptions}
          value={scale.icon || "star"}
          onChange={(value) => onScaleChange?.({ ...scale, icon: value })}
          themeColor={themeColor}
        />
      </div>

      <MiniPreviewContainer>
        <div className={styles.ratingPreview}>
          <div className={styles.ratingIcons}>
            {Array.from({ length: scale.max }, (_, i) => (
              <RatingIcon
                key={i}
                size={28}
                className={clsx(styles.ratingIcon, "theme-field-icon-color")}
                color="currentColor"
              />
            ))}
          </div>
        </div>
      </MiniPreviewContainer>
    </div>
  );
};

export default BuilderEditableRating;
