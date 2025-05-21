import DefaultDivider from "@/shared-components/divider/DefaultDivider/index";
import PendingEventFilters from "./components/PendingEventFilters";
import PendingEventList from "./components/PendingEventList";
import PendingEventsHeader from "./components/PendingEventsHeader";
import styles from "./pending-events.module.css";

const PendingEventsLayout = () => {
    return (
        <section className={styles.container}>
            <div className={styles.wrapper}>
                <PendingEventsHeader />
                <div className={styles.contentBox}>
                    <PendingEventFilters/>
                    <DefaultDivider/>
                    <div className={styles.gridContainer}>
                        <PendingEventList />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PendingEventsLayout;