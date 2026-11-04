import React from "react";
import clsx from "clsx";
import styles from "./ViewedProfileHeader.module.scss";
import { ViewedProfileHeaderProps } from "./types";
import RoleBadge from "@/shared/components/primitives/badge/RoleBadge";
import Button from "@/shared/components/controls/toggle/button/Button";
import ButtonLink from "@/shared/components/controls/toggle/link/ButtonLink";
import images from "@/shared/utils/ui/images/images";
import { getInitials } from "@/shared/utils/string/getInitials";
import { CompleteSettingsPaths } from "@/shared/constants/paths/app/settings/settingsPaths";
import { LuCalendarDays, LuCalendarPlus, LuLock, LuPencil } from "react-icons/lu";

const formatMemberSince = (iso?: string): string | null => {
  if (!iso) return null;
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return null;
  return date.toLocaleDateString("pt-BR", { month: "long", year: "numeric" });
};

const ViewedProfileHeader: React.FC<ViewedProfileHeaderProps> = ({
  profile,
  className,
  onAddToEvent,
}) => {
  const memberSince = formatMemberSince(profile.createdAt);

  return (
    <header className={clsx(styles.headerContainer, className)}>
      <div className={styles.bannerContainer}>
        <div className={styles.banner} aria-hidden>
          <img
            src={
              images.main_images.illustration.profile_page_banner_illustration
            }
            alt="Banner background"
            className={styles.bannerImage}
          />
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.topRow}>
          <div className={styles.basicInfoContainer}>
            <div className={styles.avatarWrap}>
              {profile.avatar ? (
                <img
                  className={styles.avatar}
                  src={profile.avatar}
                  alt={`${profile.name} avatar`}
                />
              ) : (
                <div
                  className={styles.avatarFallback}
                  aria-label={`${profile.name} avatar`}
                  role="img"
                >
                  <span className={styles.avatarInitials}>
                    {getInitials(profile.name)}
                  </span>
                </div>
              )}
            </div>
            <div className={styles.headerText}>
              <h1 className={styles.name}>{profile.name}</h1>
              <div className={styles.username}>@{profile.username}</div>
              {profile.role && (
                <RoleBadge
                  role={profile.role}
                  variant="list"
                  className={styles.customBadge}
                />
              )}
              <div className={styles.metaRow}>
                {profile.isPrivate && (
                  <span className={styles.metaPill}>
                    <LuLock size={14} />
                    <p>
                      {profile.isOwner
                        ? "Seu perfil é privado"
                        : "Perfil privado"}
                    </p>
                  </span>
                )}
                {memberSince && (
                  <span className={styles.metaItem}>
                    <LuCalendarDays size={14} />
                    <p>Membro desde {memberSince}</p>
                  </span>
                )}
              </div>
            </div>
          </div>
          {(profile.isOwner || onAddToEvent) && (
            <div className={styles.actions}>
              {profile.isOwner ? (
                <ButtonLink
                  to={CompleteSettingsPaths.PROFILE}
                  variant="outline"
                  scheme="neutral"
                  leftIcon={LuPencil}
                >
                  Editar perfil
                </ButtonLink>
              ) : (
                <Button
                  onClick={onAddToEvent}
                  variant="outline"
                  scheme="neutral"
                  leftIcon={LuCalendarPlus}
                >
                  Adicionar a evento
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default ViewedProfileHeader;
