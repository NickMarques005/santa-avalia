import styles from "./MyEventsLayout.module.scss";
import { useSorter } from "@/shared/hooks/controls/useSorter";
import { useFilter } from "@/shared/hooks/controls/useFilter";
import { useViewToggle } from "@/shared/hooks/controls/useViewToggle";
import { mockMyEvents } from "@/shared/mocks/myEventsMockData";
import MyEventsGrid from "../components/grid/MyEventsGrid";
import MyEventsList from "../components/list/MyEventsList";
import MyEventsCalendar from "../components/calendar/MyEventsCalendar";
import BaseDivider from "@/shared/components/divider/BaseDivider";
import { MyEventsControls } from "../components/shared/MyEventsControls";
import { MyEventsHeader } from "../components/shared/MyEventsHeader";

const MyEventsLayout = () => {

    const sorterControls = useSorter();
    const filterControls = useFilter();
    const viewToggleControls = useViewToggle();

    const renderEventsView = () => {
        switch (viewToggleControls.selected) {
            case "grid":
                return <MyEventsGrid events={mockMyEvents} />;
            case "list":
                return <MyEventsList events={mockMyEvents} />;
            case "calendar":
                return <MyEventsCalendar events={mockMyEvents} />;
            default:
                return <MyEventsGrid events={mockMyEvents} />;
        }
    };


    return (
        <section className={styles.container}>
            <div className={styles.wrapper}>
                <MyEventsHeader />
                <div className={styles.contentBox}>
                    <MyEventsControls
                        sorterControls={sorterControls}
                        filterControls={filterControls}
                        viewToggleControls={viewToggleControls}
                    />
                    <BaseDivider />
                    {
                        // Renderização dos eventos de acordo com o modo de view (Grid, Lista ou Calendário)
                        renderEventsView()
                    }
                </div>
            </div>
        </section>
    )
}

export default MyEventsLayout;