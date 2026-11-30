import React from "react";
import Button from "@/shared/components/controls/toggle/button/Button";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import { KIND_ICON } from "@/features/events/constants/resourceKindVisuals";
import { ResourceOverviewItem } from "@/features/events/subfeatures/edit/types/resource/resource-overview.types";
import styles from "./EventResourceGridCard.module.scss";
import {
  getResourceItemActions,
  handleResourceItemAction,
  ResourceItemActionHandlers,
} from "../../../../constants/resourceItem.actions";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";

interface EventResourceGridCardProps extends ResourceItemActionHandlers {
  item: ResourceOverviewItem;
  onOpen?: (item: ResourceOverviewItem) => void;
}

const EventResourceGridCard: React.FC<EventResourceGridCardProps> = ({
  item,
  onOpen,
  ...handlers
}) => {
  const Icon = KIND_ICON[item.kind];

  return (
    <div className={styles.card}>
      <div className={styles.iconRow}>
        <div className={styles.iconWrap}>
          {item.avatarUrl ? (
            <img src={item.avatarUrl} alt="" className={styles.iconImage} />
          ) : (
            <div className={styles.iconFallback}>
              <Icon size={22} />
            </div>
          )}
        </div>

        <ActionDropdown
          iconOnly
          buttonVariant="outline"
          buttonScheme="neutral"
          showChevron={false}
          actions={getResourceItemActions(item)}
          onSelect={(value) => handleResourceItemAction(value, item, handlers)}
          ariaLabel={`Ações de ${item.name}`}
        />
      </div>

      <h3 className={styles.cardTitle}>{item.name}</h3>

      {item.statusLabel && (
        <EventResourceStatusBadge
          label={item.statusLabel}
          variant={item.statusVariant}
          icon={item.statusIcon}
        />
      )}

      {item.description && (
        <p className={styles.cardDesc}>{item.description}</p>
      )}
      <span className={styles.cardInfo}>{item.infoText}</span>

      <Button
        variant="outline"
        scheme="neutral"
        size={"xs"}
        onClick={() => onOpen?.(item)}
      >
        {item.primaryActionLabel}
      </Button>
    </div>
  );
};

export default EventResourceGridCard;
