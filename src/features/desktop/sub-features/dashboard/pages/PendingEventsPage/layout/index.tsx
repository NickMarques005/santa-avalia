
import BaseDivider from "@/shared/components/divider/BaseDivider";
import styles from "./PendingEventsLayout.module.scss";
import PendingEventsHeader from "../components/PendingEventsHeader";
import PendingEventFilters from "../components/PendingEventFilters";
import PendingEventList from "../components/PendingEventList";

const PendingEventsLayout = () => {
    return (
        <section className={styles.container}>
            <div className={styles.wrapper}>
                <PendingEventsHeader />
                <div className={styles.contentBox}>
                    <PendingEventFilters/>
                    <BaseDivider/>
                    <div className={styles.gridContainer}>
                        <PendingEventList />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PendingEventsLayout;