// components/sections/StatusSection/StatusSection.tsx
import React, { useMemo } from "react";
import FormGroup from "@/shared/components/form/FormGroup";
import BaseIcon from "@/shared/components/icon/BaseIcon";
import styles from "./StatusSection.module.scss";
import type { StatusSectionProps } from "./types";
import useEventCountdown from "../../../../../hooks/view/useEventCountdown";
import EventStatusBadge from "@/shared/components/badge/EventStatusBadge";

const formatDateLong = (iso?: string | null) =>
    iso
        ? new Date(iso).toLocaleDateString("pt-BR", {
            day: "2-digit",
            month: "long",
            year: "numeric",
        })
        : "";

function formatCompactCountdown(c?: ReturnType<typeof useEventCountdown>["countdown"]) {
    if (!c) return "";
    if (c.isFinished) return "Encerrado";

    const parts: { value: number; label: string }[] = [];
    if (c.days) parts.push({ value: c.days, label: c.days === 1 ? "dia" : "dias" });
    if (c.hours) parts.push({ value: c.hours, label: c.hours === 1 ? "hora" : "horas" });
    if (c.minutes) parts.push({ value: c.minutes, label: c.minutes === 1 ? "minuto" : "minutos" });
    if (!c.days && !c.hours) parts.push({ value: c.seconds, label: "segundos" });

    return parts;
}

const StatusSection: React.FC<StatusSectionProps> = ({ publicEvent }) => {
    const { mode, countdown } = useEventCountdown(
        publicEvent?.period?.startDate ?? null,
        publicEvent?.period?.endDate ?? null
    );

    const isPublished = !!publicEvent?.isPublished;
    const statusKey = publicEvent?.status ?? (isPublished ? "upcoming" : "draft");
    const showCountdown = statusKey === "in_progress" || statusKey === "upcoming";

    const countdownParts = useMemo(() => {
        if (!showCountdown || !countdown) return null;
        return formatCompactCountdown(countdown);
    }, [showCountdown, countdown]);

    const countdownTitle = mode === "untilEnd" ? "Tempo restante" : "Início em";

    if (!publicEvent) return null;

    return (
        <FormGroup
            title="Status"
            groupIcon="FaInfoCircle"
            groupIconSize={18}
            hasDivider={true}
            className={styles.wrapper}
        >
            <div className={styles.container}>
                {/* Left: Publish Info */}
                <div className={styles.publishInfo}>
                    <div className={styles.publishIconContainer}>
                        <BaseIcon
                            name={isPublished ? "ImFlag" : "MdEditSquare"}
                            size={20}
                            color={isPublished ? "#e74f4fff" : "#6b7280"}
                        />
                    </div>
                    <div className={styles.publishDetails}>
                        <div className={styles.publishState}>
                            {isPublished ? "Publicado" : "Rascunho"}
                        </div>
                        <div className={styles.publishDate}>
                            {isPublished
                                ? publicEvent.publishedAt
                                    ? formatDateLong(publicEvent.publishedAt) : "Data de publicação não informada"
                                : "Evento não publicado"}
                        </div>
                    </div>
                </div>

                {/* Right: Status & Countdown */}
                <div className={styles.statusInfo}>
                    <EventStatusBadge status={statusKey} isPublished={isPublished} />

                    {showCountdown && countdownParts && countdownParts !== "Encerrado" && (
                        <div className={styles.countdownContainer} aria-live="polite">
                            <div className={styles.countdownHeader}>
                                <BaseIcon name="FaClock" size={14} color="#c31432" />
                                <span className={styles.countdownTitle}>{countdownTitle}</span>
                            </div>
                            <div className={styles.countdownValues}>
                                {Array.isArray(countdownParts) &&
                                    countdownParts.map((part, index) => (
                                        <div key={index} className={styles.countdownItem}>
                                            <span className={styles.countdownNumber}>{part.value}</span>
                                            <span className={styles.countdownLabel}>{part.label}</span>
                                        </div>
                                    ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </FormGroup>
    );
};

export default StatusSection;