import React from "react";
import clsx from "clsx";
import { TbCalendarPlus, TbCube } from "react-icons/tb";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { ActionDropdownOption } from "@/shared/types/components/dropdown.types";
import styles from "./RecentlyUsedTemplateCard.module.scss";
import { RecentlyUsedTemplateCardProps } from "./types";
import {
  resolveTemplateAvatar,
  resolveTemplateMeta,
  resolveTemplateTitle,
} from "../../../templates/helpers/resolveTemplateContent.helpers";

type RecentTemplateCardAction = "use-in-event";

const RECENT_TEMPLATE_CARD_ACTIONS: ActionDropdownOption<RecentTemplateCardAction>[] = [
  { label: "Usar em um evento", value: "use-in-event", icon: TbCalendarPlus },
];

const RecentlyUsedTemplateCard: React.FC<RecentlyUsedTemplateCardProps> = ({
  item,
  onOpen,
  onUseInEvent,
  className,
}) => {
  const { imageUrl, FallbackIcon } = resolveTemplateAvatar(item);
  const title = resolveTemplateTitle(item);
  const meta = resolveTemplateMeta(item);

  return (
    <div
      className={clsx(styles.card, onUseInEvent && styles.hasAction, className)}
      onClick={() => onOpen?.(item)}
      role="button"
      tabIndex={0}
      aria-label={title}
    >
      <div className={styles.avatarWrap}>
        {imageUrl ? (
          <img src={imageUrl} alt="" className={styles.avatarImg} />
        ) : (
          <div className={styles.avatarFallback}>
            <FallbackIcon size={20} />
          </div>
        )}

        <span className={styles.badge}>
          <TbCube size={11} className={styles.badgeIcon} />
        </span>
      </div>

      <div className={styles.body}>
        <h4 className={styles.title} title={title}>
          {title}
        </h4>
        <p className={styles.meta}>{meta}</p>
      </div>

      {onUseInEvent && (
        <div className={styles.actionWrap} onClick={(e) => e.stopPropagation()}>
          <ActionDropdown<RecentTemplateCardAction>
            iconOnly
            buttonVariant="ghost"
            buttonSize="xs"
            iconSize={16}
            showChevron={false}
            actions={RECENT_TEMPLATE_CARD_ACTIONS}
            onSelect={() => onUseInEvent(item)}
            ariaLabel={`Ações de ${title}`}
          />
        </div>
      )}
    </div>
  );
};

export default RecentlyUsedTemplateCard;
