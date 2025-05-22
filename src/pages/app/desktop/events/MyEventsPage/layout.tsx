import styles from "./my-events.module.css";
import { EventStructure } from "@/types/features/event/EventTypes";
import MyEventsHeader from "./components/MyEventsHeader";
import MyEventsGrid from "./components/MyEventsGrid";
import DefaultDivider from "@/shared-components/divider/DefaultDivider";
import MyEventsControls from "./components/MyEventsControls";
import { useSorter } from "@/hooks/controls/useSorter";
import { useFilter } from "@/hooks/controls/useFilter";
import { useViewToggle } from "@/hooks/controls/useViewToggle";
import MyEventsCalendar from "./components/MyEventsCalendar/index";
import MyEventsList from "./components/MyEventsList/index";

const mockMyEvents: EventStructure[] = [
    {
        id: "1",
        name: "Semana Acadêmica Unisanta",
        description: "Apresentações de projetos interdisciplinares. wgergregrwg w g3gwr3 w h h3hrhhe h er ",
        date: "2025-05-10",
        location: "Bloco B",
        members: [
            { _id: "01", uid: "01", name: "Ana", role: "administrador", email: "ana@gmail.com" },
            { _id: "02", uid: "02", name: "Carlos", role: "avaliador", email: "carlos@gmail.com" },
            { _id: "02", uid: "02", name: "Eduarda", role: "gerente", email: "eduarda@gmail.com" },
            { _id: "02", uid: "02", name: "Bruno", role: "avaliador", email: "bruno@gmail.com" },
            { _id: "02", uid: "02", name: "Tonynho", role: "avaliador", email: "tonynho@gmail.com" },
        ],
        isPublished: true
    },
    {
        id: "2",
        name: "Sketch Evento 1",
        members: [
            { _id: "01", uid: "01", name: "Ana", role: "administrador", email: "ana@gmail.com" },
        ],
        isPublished: false
    },
];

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