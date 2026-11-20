import React, { useState } from "react";
import clsx from "clsx";
import { TbFileTextSpark } from "react-icons/tb";
import { LuFileText, LuClock, LuFolder, LuClipboardCheck } from "react-icons/lu";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import FormPresenceAvatars from "@/features/form-builder/components/FormPresenceAvatars";
import HoverRevealWrapper from "@/shared/components/composition/wrapper/HoverRevealWrapper";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import TagBadge from "@/features/desktop/subfeatures/activities/tasks/components/common/TagBadge";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { FormOverviewGridCardProps } from "./types";
import styles from "./FormOverviewGridCard.module.scss";
import { isProjectFormItem } from "@/features/form/types/form.item.types";
import {
  FORM_STATUS_LABEL,
  FORM_STATUS_VARIANT,
  FORM_STATUS_ICON,
  FORM_REVISION_BADGE,
  FORM_TYPE_TAG_LABEL,
  FORM_TYPE_TAG_ICON,
  FORM_TYPE_TAG_COLOR,
} from "@/features/form/constants/formOverview.constants";

const FormOverviewGridCard: React.FC<FormOverviewGridCardProps> = ({
  item,
  className,
  onOpen,
  actions = [],
  onSelectAction,
  presence,
}) => {
  const statusLabel = FORM_STATUS_LABEL[item.status] ?? item.status;
  const statusVariant = FORM_STATUS_VARIANT[item.status] ?? "neutral";
  const statusIcon = FORM_STATUS_ICON[item.status];
  const isProjectForm = isProjectFormItem(item);
  const typeTag = isProjectForm ? "event" : "single";
  const isDraft = item.status === "draft";
  const hasSnapshot = !!item.formSnapshotUrl;
  const [actionsMenuOpen, setActionsMenuOpen] = useState(false);

  const avatarMembers = (item.activeUsers ?? []).map((u) => ({
    id: u.id,
    name: u.name,
    avatar: u.avatar ?? undefined,
  }));

  // Dono só faz sentido pra form `single` (individual) — `event` não tem um
  // único dono, é colaborativo entre membros do evento/projeto (RDN-3G).
  const ownerFirstName = !isProjectForm ? item.createdBy?.name?.split(" ")[0] : undefined;

  return (
    <div
      className={clsx(styles.card, className)}
      data-hover-reveal-root
      onClick={() => onOpen?.(item)}
      role="button"
      tabIndex={0}
    >
      <HoverRevealWrapper
        className={styles.coverWrap}
        visible={actionsMenuOpen}
        reveal={
          actions.length > 0 && (
            <ActionDropdown
              iconOnly
              buttonVariant={"filled"}
              buttonScheme={"white"}
              buttonSize="sm"
              iconSize={18}
              showChevron={false}
              actions={actions}
              onSelect={(value) => onSelectAction?.(value)}
              onOpenChange={setActionsMenuOpen}
              ariaLabel={`Ações de ${item.title}`}
            />
          )
        }
      >
        <div
          className={clsx(
            styles.cover,
            styles.coverFallback,
            isDraft && !hasSnapshot && styles.coverDraft,
            isDraft && hasSnapshot && styles.coverDraftSnapshot,
          )}
        >
          {item.formSnapshotUrl ? (
            <img
              src={item.formSnapshotUrl}
              alt={item.title}
              className={styles.coverImage}
            />
          ) : (
            <TbFileTextSpark size={32} />
          )}
          <FormPresenceAvatars actors={presence} />
        </div>
      </HoverRevealWrapper>

      <div className={styles.body}>
        <div className={styles.contentWrap}>
          <div className={styles.badges}>
            <EventResourceStatusBadge
              label={statusLabel}
              variant={statusVariant}
              icon={statusIcon}
            />
            {item.revisionState && (
              <EventResourceStatusBadge
                label={FORM_REVISION_BADGE.label}
                variant={FORM_REVISION_BADGE.variant}
                icon={FORM_REVISION_BADGE.icon}
              />
            )}
            <TagBadge
              label={FORM_TYPE_TAG_LABEL[typeTag]}
              icon={FORM_TYPE_TAG_ICON[typeTag]}
              customColor={FORM_TYPE_TAG_COLOR[typeTag]}
            />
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
            {ownerFirstName ? (
              <div className={styles.ownerInfo}>
                <AvatarGroup
                  members={[
                    {
                      id: item.createdBy!.id,
                      name: item.createdBy!.name,
                      avatar: item.createdBy!.avatar ?? undefined,
                    },
                  ]}
                  maxVisible={1}
                  size={22}
                  hasLabel={false}
                />
                <span className={styles.ownerName}>{ownerFirstName}</span>
              </div>
            ) : (
              <AvatarGroup
                members={avatarMembers}
                maxVisible={3}
                size={26}
                hasLabel={false}
              />
            )}

            <div className={styles.footerMeta}>
              <span className={styles.metaItem}>
                <LuFileText size={15} /> {item.fieldCount}
              </span>
              {item.responsesCount !== undefined && (
                <span
                  className={styles.metaItem}
                  title={`${item.responsesCount} resposta${item.responsesCount === 1 ? "" : "s"}`}
                >
                  <LuClipboardCheck size={14} /> {item.responsesCount}
                </span>
              )}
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
