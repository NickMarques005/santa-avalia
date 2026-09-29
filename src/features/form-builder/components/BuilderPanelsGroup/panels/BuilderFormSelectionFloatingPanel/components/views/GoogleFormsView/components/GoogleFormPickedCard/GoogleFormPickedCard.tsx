import React from "react";
import clsx from "clsx";
import styles from "./GoogleFormPickedCard.module.scss";
import { GoogleFormPickedCardProps } from "./types";
import IconToggleButton from "@/shared/components/controls/toggle/button/IconToggleButton";
import images from "@/shared/utils/ui/images/images";
import { IoMdClose } from "react-icons/io";

const GoogleFormPickedCard: React.FC<GoogleFormPickedCardProps> = ({
  name,
  thumbnailUrl,
  onRemove,
  className,
}) => {
  return (
    <div className={clsx(styles.card, className)}>
      <div className={styles.coverWrap}>
        <div className={clsx(styles.cover, !thumbnailUrl && styles.coverFallback)}>
          {thumbnailUrl ? (
            <img src={thumbnailUrl} alt={name} className={styles.coverImage} />
          ) : (
            <img
              src={images.form_images.illustrations.google_form_content_icon}
              alt=""
              className={styles.fallbackImage}
            />
          )}
        </div>

        <div className={styles.actionWrap}>
          <IconToggleButton
            icon={IoMdClose}
            ariaLabel={`Remover ${name} da seleção`}
            scheme="white"
            iconSize={14}
            variant="filled"
            size="xxs"
            radius="circle"
            onClick={onRemove}
          />
        </div>
      </div>

      <div className={styles.body}>
        <h3 className={styles.name}>{name}</h3>
      </div>
    </div>
  );
};

export default React.memo(GoogleFormPickedCard);
