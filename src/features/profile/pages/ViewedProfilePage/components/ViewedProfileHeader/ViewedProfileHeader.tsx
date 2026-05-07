import Button from "@/shared/components/controls/toggle/button/Button";
import React from "react";
import clsx from "clsx";
import styles from "./ViewedProfileHeader.module.scss";
import { ViewedProfileHeaderProps } from "./types";
import RoleBadge from "@/shared/components/primitives/badge/RoleBadge";
import StatProfileItem from "../StatProfileItem";
import images from "@/shared/utils/ui/images/images";
import {
  FaEnvelope,
  FaUser,
  FaUserPlus,
  FaChartSimple,
  FaRegCalendar,
  FaRegFileLines,
  FaRegFolderOpen,
} from "react-icons/fa6";

const ViewedProfileHeader: React.FC<ViewedProfileHeaderProps> = ({
  user,
  evaluationsCount = 0,
  eventsCount = 0,
  reportsCount = 0,
  projectsCount = 0,
  onInvite,
  onContact,
  className,
  isAuthenticated = false,
}) => {
  const stats = [
    {
      icon: FaRegFileLines,
      label: "Avaliações feitas",
      value: evaluationsCount,
    },
    {
      icon: FaRegCalendar,
      label: "Eventos participados",
      value: eventsCount,
    },
    {
      icon: FaRegFolderOpen,
      label: "Projetos avaliados",
      value: projectsCount,
    },
    {
      icon: FaChartSimple,
      label: "Relatórios gerados",
      value: reportsCount,
    },
  ];

  const handleInvite = () => onInvite?.(user.id);
  const handleContact = () => {
    if (onContact) {
      onContact(user.email);
    } else {
      const to = user.email ?? "";
      if (to) window.location.href = `mailto:${to}`;
    }
  };

  return (
    <header className={clsx(styles.headerContainer, className)}>
      <div className={styles.bannerContainer}>
        <div className={styles.banner} aria-hidden>
          <img
            src={
              images.main_images.illustration
                .profile_page_background_illustration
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
              {user.avatar ? (
                <img
                  className={styles.avatar}
                  src={user.avatar}
                  alt={`${user.name} avatar`}
                />
              ) : (
                <div className={styles.avatarFallback}>
                  <FaUser size={40} color="#6f5b5bff" />
                </div>
              )}
            </div>
            <div className={styles.headerText}>
              <h1 className={styles.name}>{user.name}</h1>
              <div className={styles.username}>@{user.username}</div>
              <RoleBadge
                role={user.role}
                variant="list"
                className={styles.customBadge}
              />
            </div>
          </div>
          {isAuthenticated && (
            <div className={styles.actions}>
              <Button
                scheme="neutral"
                variant="outline"
                leftIcon={FaEnvelope}
                onClick={handleContact}
              >
                Entrar em contato
              </Button>
              <Button leftIcon={FaUserPlus} onClick={handleInvite}>
                Convidar para evento
              </Button>
            </div>
          )}
        </div>

        <div className={styles.bottomRow}>
          <div className={styles.statsGrid}>
            {stats.map((stat) => (
              <StatProfileItem
                key={stat.label}
                icon={stat.icon}
                label={stat.label}
                value={stat.value}
              />
            ))}
          </div>
        </div>
      </div>
    </header>
  );
};

export default ViewedProfileHeader;
