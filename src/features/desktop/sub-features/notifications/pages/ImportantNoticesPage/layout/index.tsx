import { useState } from "react";
import styles from "./ImportantNoticesLayout.module.scss";
import DateIndicator from "@/shared/components/date/DateIndicator/index";
import { getDateLabel } from "@/shared/utils/date/formatDate";
import { mockNotifications } from "@/shared/mocks/notificationMockData";
import { NotificationStructure } from "@/shared/types/features/notification/notification";
import ImportantNoticesHeader from "../components/ImportantNoticesHeader";
import ImportantNoticeFilters from "../components/ImportantNoticeFilters";
import NoNoticesFound from "../components/NoNoticesFound";
import NotificationCard from "../components/NotificationCard";


export type ImportantNoticeFilterValue = "all" | "events" | "requests" | "forms" | "others";

const ImportantNoticesLayout = () => {
    const [selectedFilter, setSelectedFilter] = useState<ImportantNoticeFilterValue>("all");

    const filteredNotifications = mockNotifications.filter((notification) => {
        const type = notification.properties.type;
        if (selectedFilter === "all") return true;
        if (selectedFilter === "events") return type === "event";
        if (selectedFilter === "requests") return type === "solicitation";
        if (selectedFilter === "forms") return type === "form";
        if (selectedFilter === "others") return type === "update" || type === "chat";
        return false;
    });

    const groupedByDate = filteredNotifications.reduce((acc, curr) => {
        const label = getDateLabel(curr.createdAt);
        if (!acc[label]) acc[label] = [];
        acc[label].push(curr);
        return acc;
    }, {} as Record<string, NotificationStructure[]>);

    return (
        <section className={styles.container}>
            <div className={styles.wrapper}>
                <ImportantNoticesHeader />
                <div className={styles.content}>
                    <ImportantNoticeFilters selected={selectedFilter} onChange={setSelectedFilter} />
                    <div className={styles.notificationsContainer}>
                        {filteredNotifications.length === 0 ? (
                            <NoNoticesFound />
                        ) : (
                            Object.entries(groupedByDate).map(([dateLabel, notifications]) => (
                                <div key={dateLabel} className={styles.dayGroup}>
                                    <DateIndicator label={dateLabel} />
                                    {notifications.map((notification, index) => {
                                        const isLast = index === notifications.length - 1;
                                        return (
                                        <NotificationCard
                                            key={notification.id}
                                            notification={notification}
                                            isLastItem={isLast}
                                        />
                                    )})}
                                </div>
                            ))
                        )
                        }
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ImportantNoticesLayout;
