import React, { useState } from "react";
import clsx from "clsx";
import { TbFileTextSpark } from "react-icons/tb";
import { LuFileText, LuClock, LuFolder, LuTriangleAlert, LuStar } from "react-icons/lu";
import HoverManyInfoIconWrap from "@/shared/components/primitives/icon/HoverManyInfoIconWrap";
import AvatarGroup from "@/shared/components/primitives/group/AvatarGroup";
import ActionDropdown from "@/shared/components/overlay/dropdown/ActionDropdown";
import HoverRevealWrapper from "@/shared/components/composition/wrapper/HoverRevealWrapper";
import BaseDivider from "@/shared/components/primitives/divider/BaseDivider";
import EventResourceStatusBadge from "@/features/events/components/EventResourceStatusBadge";
import ObjectPresenceBadge from "@/shared/components/collaboration/ObjectPresenceBadge";
import { useResourcesCollaboration } from "@/features/events/contexts/edit/ResourcesCollaborationContext";
import { getFormStatusBadge } from "@/features/events/pages/edit/EditEventResourcesPages/EditFormResourcePage/constants/formBadge.config";
import { formatRelativeTimeFromNow } from "@/shared/utils/date/formatDate";
import { ProjectFormsGridCardProps } from "./types";
import styles from "./ProjectFormGridCard.module.scss";
import { FaRegFolderClosed } from "react-icons/fa6";

const ProjectFormsGridCard: React.FC<ProjectFormsGridCardProps> = ({
  form,
  className,
  onOpen,
  actions = [],
  onSelectAction,
}) => {
  const statusBadge = getFormStatusBadge(form.status);
  const hasFormSnapshot = form.formSnapshotUrl;
  const isDraft = form.status === "draft";
  const hasScoring = form.settings?.evaluation?.scoringMode === "enabled";
  const [actionsMenuOpen, setActionsMenuOpen] = useState(false);

  const avatarMembers = (form.activeUsers ?? []).map((u) => ({
    id: u.id,
    name: u.name,
    avatar: u.avatar ?? undefined,
  }));

  const projects = form.projects ?? [];
  const projectAvatarMembers = projects.map((p) => ({
    id: p.id,
    name: p.name,
    avatar: p.avatarUrl ?? undefined,
  }));

  const { entriesByObject } = useResourcesCollaboration();
  const presenceEntries = entriesByObject.get(form.id) ?? [];

  return (
    <div className={styles.presenceWrapper}>
      {presenceEntries.length > 0 && (
        <ObjectPresenceBadge
          entries={presenceEntries}
          className={styles.presenceStack}
        />
      )}
      <div
        className={clsx(styles.card, className)}
        onClick={() => onOpen?.(form)}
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
                buttonScheme="white"
                buttonSize="sm"
                iconSize={18}
                showChevron={false}
                actions={actions}
                onSelect={(value) => onSelectAction?.(value)}
                onOpenChange={setActionsMenuOpen}
                ariaLabel={`Ações de ${form.title}`}
              />
            )
          }
        >
          <div
            className={clsx(
              styles.cover,
              styles.coverFallback,
              isDraft && !hasFormSnapshot && styles.coverDraft,
              isDraft && hasFormSnapshot && styles.coverDraftSnapshot,
            )}
          >
            {hasFormSnapshot ? (
              <img
                src={form.formSnapshotUrl}
                alt={form.title}
                className={styles.coverImage}
              />
            ) : (
              <TbFileTextSpark size={32} />
            )}
          </div>
        </HoverRevealWrapper>

        <div className={styles.body}>
          <div className={styles.contentWrap}>
            <div className={styles.badges}>
              <EventResourceStatusBadge
                label={statusBadge.label}
                variant={statusBadge.variant}
                icon={statusBadge.icon}
              />
              {hasScoring && (
                <EventResourceStatusBadge
                  label="Com pontuação"
                  icon={LuStar}
                  customColor="#d58700"
                />
              )}
            </div>

            <div className={styles.titleRow}>
              <h3 className={styles.title}>{form.title}</h3>
              {!!form.attentionMessages?.length && (
                <div onClick={(e) => e.stopPropagation()}>
                  <HoverManyInfoIconWrap
                    icon={LuTriangleAlert}
                    scheme="warning"
                    size="sm"
                    title="Em atenção"
                    messages={form.attentionMessages}
                    ariaLabel={`${form.title} está em atenção`}
                  />
                </div>
              )}
            </div>

            {form.description && (
              <p className={styles.description}>{form.description}</p>
            )}

            {projectAvatarMembers.length > 0 && (
              <AvatarGroup
                members={projectAvatarMembers}
                variant="light"
                maxVisible={3}
                size={26}
                hasLabel={true}
                label={`${projectAvatarMembers.length} projeto${projectAvatarMembers.length === 1 ? "" : "s"} vinculado${projectAvatarMembers.length === 1 ? "" : "s"}`}
                fallbackIcon={FaRegFolderClosed}
              />
            )}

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
              <AvatarGroup
                members={avatarMembers}
                variant="light"
                maxVisible={3}
                size={26}
                hasLabel={false}
              />

              <div className={styles.footerMeta}>
                <span className={styles.metaItem}>
                  <LuFileText size={15} /> {form.fieldCount}
                </span>
                {form.updatedAt && (
                  <span className={styles.metaItem}>
                    <LuClock size={13} />{" "}
                    {formatRelativeTimeFromNow(form.updatedAt)}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectFormsGridCard;
