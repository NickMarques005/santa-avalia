import styles from "./my-events.module.css";
import MyEventsHeader from "./components/shared/MyEventsHeader";
import DefaultDivider from "@/shared/components/divider/BaseDivider";
import MyEventsControls from "./components/shared/MyEventsControls";
import { useSorter } from "@/shared/hooks/controls/useSorter";
import { useFilter } from "@/shared/hooks/controls/useFilter";
import { useViewToggle } from "@/shared/hooks/controls/useViewToggle";
import MyEventsList from "./components/list/MyEventsList/index";
import { mockMyEvents } from "@/shared/mocks/myEventsMockData";
import MyEventsCalendar from "./components/calendar/MyEventsCalendar";
import MyEventsGrid from "./components/grid/MyEventsGrid";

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
                    <DefaultDivider />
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