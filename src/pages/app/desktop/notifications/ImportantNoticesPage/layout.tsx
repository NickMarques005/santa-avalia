import { useState } from "react";
import styles from "./important-notices.module.css";
import ImportantNoticeFilters from "./components/ImportantNoticeFilters";
import DefaultDivider from "@/shared-components/divider/DefaultDivider";
import ImportantNoticesHeader from "./components/ImportantNoticesHeader";
import NoNoticesFound from "./components/NoNoticesFound";

const ImportantNoticesLayout = () => {
    const [selectedFilter, setSelectedFilter] = useState<"all" | "events" | "requests" | "forms" | "others">("all");

    return (
        <section className={styles.container}>
            <div className={styles.wrapper}>
                <ImportantNoticesHeader />
                <DefaultDivider />
                <div className={styles.content}>
                    <ImportantNoticeFilters selected={selectedFilter} onChange={setSelectedFilter} />
                    <div className={styles.notificationsContainer}>
                        <NoNoticesFound/>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default ImportantNoticesLayout;
