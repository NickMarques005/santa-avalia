import React from "react";
import clsx from "clsx";
import { TbFileTextSpark } from "react-icons/tb";
import { LuFileText, LuClock, LuFolder } from "react-icons/lu";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { ProjectFormsGridCardProps } from "./types";
import styles from "./ProjectFormsGridCard.module.scss";

const STATUS_LABEL: Record<string, string> = {
  draft: "Rascunho",
  published: "Publicado",
  archived: "Arquivado",
};

const STATUS_VARIANT: Record<string, "success" | "warning" | "danger" | "neutral"> = {
  draft: "neutral",
  published: "success",
  archived: "danger",
};

const ProjectFormsGridCard: React.FC<ProjectFormsGridCardProps> = ({
  form,
  className,
  onOpen,
  actions = [],
  onSelectAction,
}) => {
  const statusLabel = STATUS_LABEL[form.status] ?? form.status;
  const statusVariant = STATUS_VARIANT[form.status] ?? "neutral";

  const avatarMembers = (form.activeUsers ?? []).map((u) => ({
    id: u.id,
    name: u.name,
    avatar: u.avatar ?? undefined,
  }));

  return (
    <div
      className={clsx(styles.card, className)}
      onClick={() => onOpen?.(form)}
      role="button"
      tabIndex={0}
    >
      <div className={styles.coverWrap}>
        <div className={clsx(styles.cover, styles.coverFallback, form.status === "draft" && styles.coverDraft)}>
          <TbFileTextSpark size={32} color="rgba(255,255,255,0.85)" />
        </div>

        {actions.length > 0 && (
          <div className={styles.actionWrap} onClick={(e) => e.stopPropagation()}>
            <ActionDropdown
              iconOnly
              buttonVariant="filled"
              buttonScheme="white"
              buttonSize="sm"
              iconSize={18}
              showChevron={false}
              actions={actions}
              onSelect={(value) => onSelectAction?.(value)}
              ariaLabel={`Ações de ${form.title}`}
            />
          </div>
        )}
      </div>

      <div className={styles.body}>
        <div className={styles.contentWrap}>
          <div className={styles.badges}>
            <EventResourceStatusBadge label={statusLabel} variant={statusVariant} />
            {form.projectName && <span className={styles.tagBadge}>{form.projectName}</span>}
          </div>

          <h3 className={styles.title}>{form.title}</h3>
          {form.description && <p className={styles.description}>{form.description}</p>}

          {form.eventName && (
            <span className={styles.contextInfo}>
              <LuFolder size={13} />
              {form.eventName}
            </span>
          )}
        </div>

        <div className={styles.footerWrap}>
          <BaseDivider margin="0" />

          <div className={styles.footer}>
            <AvatarGroup members={avatarMembers} maxVisible={3} size={26} hasLabel={false} />

            <div className={styles.footerMeta}>
              <span className={styles.metaItem}>
                <LuFileText size={15} /> {form.fieldCount}
              </span>
              {form.updatedAt && (
                <span className={styles.metaItem}>
                  <LuClock size={13} /> {formatRelativeTimeFromNow(form.updatedAt)}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectFormsGridCard;