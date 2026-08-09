import React from "react";
import clsx from "clsx";
import { TbFileTextSpark } from "react-icons/tb";
import { LuFileText, LuClock, LuFolder, LuUser } from "react-icons/lu";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { FormOverviewGridCardProps } from "./types";
import styles from "./FormOverviewGridCard.module.scss";
import { isProjectFormItem } from "@/features/form/types/form.item.types";
import { FORM_STATUS_LABEL, FORM_STATUS_VARIANT } from "@/features/form/constants/formOverview.constants";

const FormOverviewGridCard: React.FC<FormOverviewGridCardProps> = ({
  item,
  className,
  onOpen,
  actions = [],
  onSelectAction,
}) => {
  const statusLabel = FORM_STATUS_LABEL[item.status] ?? item.status;
  const statusVariant = FORM_STATUS_VARIANT[item.status] ?? "neutral";
  const isProjectForm = isProjectFormItem(item);

  const avatarMembers = (item.activeUsers ?? []).map((u) => ({
    id: u.id,
    name: u.name,
    avatar: u.avatar ?? undefined,
  }));

  return (
    <div
      className={clsx(styles.card, className)}
      onClick={() => onOpen?.(item)}
      role="button"
      tabIndex={0}
    >
      <div className={styles.coverWrap}>
        <div
          className={clsx(
            styles.cover,
            styles.coverFallback,
            item.status === "draft" && styles.coverDraft,
          )}
        >
          <TbFileTextSpark size={32} color="rgba(255,255,255,0.85)" />
        </div>

        {actions.length > 0 && (
          <div
            className={styles.actionWrap}
            onClick={(e) => e.stopPropagation()}
          >
            <ActionDropdown
              iconOnly
              buttonVariant="filled"
              buttonScheme="white"
              buttonSize="sm"
              iconSize={18}
              showChevron={false}
              actions={actions}
              onSelect={(value) => onSelectAction?.(value)}
              ariaLabel={`Ações de ${item.title}`}
            />
          </div>
        )}
      </div>

      <div className={styles.body}>
        <div className={styles.contentWrap}>
          <div className={styles.badges}>
            <EventResourceStatusBadge
              label={statusLabel}
              variant={statusVariant}
            />
            {isProjectForm ? (
              <span className={styles.tagBadge}>{item.projectName}</span>
            ) : (
              <span className={styles.tagBadgeSingle}>
                <LuUser size={11} /> Individual
              </span>
            )}
          </div>

          <h3 className={styles.title}>{item.title}</h3>
          {item.description && (
            <p className={styles.description}>{item.description}</p>
          )}

          {isProjectForm && (
            <span className={styles.contextInfo}>
              <LuFolder size={13} />
              {item.eventName}
            </span>
          )}
        </div>

        <div className={styles.footerWrap}>
          <BaseDivider margin="0" />

          <div className={styles.footer}>
            <AvatarGroup
              members={avatarMembers}
              maxVisible={3}
              size={26}
              hasLabel={false}
            />

            <div className={styles.footerMeta}>
              <span className={styles.metaItem}>
                <LuFileText size={15} /> {item.fieldCount}
              </span>
              {item.updatedAt && (
                <span className={styles.metaItem}>
                  <LuClock size={13} />{" "}
                  {formatRelativeTimeFromNow(item.updatedAt)}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FormOverviewGridCard;
