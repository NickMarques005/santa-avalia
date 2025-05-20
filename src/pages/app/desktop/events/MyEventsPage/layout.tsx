import styles from "./my-events.module.css";
import { EventStructure } from "@/types/features/event/EventTypes";
import MyEventsHeader from "./components/MyEventsHeader";
import MyEventsGrid from "./components/MyEventsGrid";
import DefaultDivider from "@/shared-components/divider/DefaultDivider";
import MyEventsControls from "./components/MyEventsControls";

const mockMyEvents: EventStructure[] = [
    {
        id: "1",
        name: "Semana Acadêmica",
        description: "Apresentações de projetos interdisciplinares. wgergregrwg w g3gwr3 w h h3hrhhe h er ",
        date: "2025-05-10",
        location: "Bloco B",
        members: [
            { _id: "01", uid: "01", name: "Ana", role: "administrador", email: "ana@gmail.com" },
            { _id: "02", uid: "02", name: "Carlos", role: "avaliador", email: "carlos@gmail.com" },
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

    return (
        <section className={styles.container}>
            <div className={styles.wrapper}>
                <MyEventsHeader />
                <div className={styles.contentBox}>
                    <MyEventsControls/>
                    <DefaultDivider/>
                    <MyEventsGrid events={mockMyEvents} />
                </div>
            </div>
        </section>
    )
}

export default MyEventsLayout;