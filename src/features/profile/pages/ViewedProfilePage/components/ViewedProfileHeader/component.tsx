import React from "react";
import clsx from "clsx";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import styles from "./ViewedProfileHeader.module.scss";
import SecondaryButton from "@/shared/components/toggle/button/SecondaryButton";
import { ViewedProfileHeaderProps } from "./types";
import RoleBadge from "@/shared/components/badge/RoleBadge";
import StatProfileItem from "../StatProfileItem";

const ViewedProfileHeader: React.FC<ViewedProfileHeaderProps> = ({
    user,
    evaluationsCount = 0,
    eventsCount = 0,
    reportsCount = 0,
    projectsCount = 0,
    onInvite,
    onContact,
    className,
}) => {
    const handleInvite = () => {
        onInvite?.(user.id);
    };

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
                <div className={styles.banner} aria-hidden />
            </div>

            <div className={styles.content}>
                <div className={styles.topRow}>
                    <div className={styles.basicInfoContainer}>
                        <div className={styles.avatarWrap}>
                            {user.avatar ? (
                                <img className={styles.avatar} src={user.avatar} alt={`${user.name} avatar`} />
                            ) : (
                                <div className={styles.avatarFallback}>
                                    <BaseIcon name="FaUser" size={40} color="#6f5b5bff" />
                                </div>
                            )}
                        </div>
                        <div className={styles.headerText}>
                            <h1 className={styles.name}>{user.name}</h1>
                            <div className={styles.username}>@{user.username}</div>
                            <RoleBadge role={user.role} variant="list" />
                        </div>
                    </div>
                    <div className={styles.actions}>
                        <SecondaryButton
                            onClick={handleContact}
                            text="Entrar em contato"
                            iconLeftName="FaEnvelope"
                            variant="simple"
                            width="170px"
                        />
                        <SecondaryButton
                            onClick={handleInvite}
                            text="Convidar para evento"
                            iconLeftName="FaUserPlus"
                            variant="default"
                            width="190px"
                        />
                    </div>
                </div>
                <div className={styles.bottomRow}>
                    <div className={styles.statsRow}>
                        <StatProfileItem iconName="LuClipboardCheck" label="Avaliações feitas" value={evaluationsCount} description={`${evaluationsCount} avaliações concluídas`} />
                        <StatProfileItem iconName="FaRegCalendar" label="Eventos participados" value={eventsCount} description={`${eventsCount} eventos`} />
                        <StatProfileItem iconName="FaRegFolderOpen" label="Projetos avaliados" value={projectsCount} description={`${projectsCount} projetos`} />
                        <StatProfileItem iconName="FaRegFile" label="Relatórios gerados" value={reportsCount} description={`${reportsCount} relatórios`} />
                    </div>
                </div>
            </div>
        </header>
    );
};

export default ViewedProfileHeader;