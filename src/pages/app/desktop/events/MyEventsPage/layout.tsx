import { BaseIcon } from "@/shared-components/icon/BaseIcon/index";
import styles from "./my-events.module.css";

const mockMyEvents = [
    {
        id: "1",
        name: "Evento 1",
        description: "Evento com apresentações de projetos acadêmicos.",
        date: "2025-05-10",
    },
    {
        id: "2",
        name: "Evento 2",
        description: "Apresentações focadas em soluções criativas para problemas reais.",
        date: "2025-05-20",
    },
    {
        id: "3",
        name: "Evento 3",
        description: "Evento com projetos de diferentes cursos e áreas.",
        date: "2025-06-01",
    },
];

const MyEventsLayout = () => {

    return (
        <div className={styles["my-events-container"]}>
            <div className={styles["my-events-wrapper"]}>
                <div className={styles["my-events-header"]}>
                    <div className={styles["my-events-title-container"]}>

                    </div>
                    <div className={"my-events-feature-options"}>

                    </div>
                </div>

                <div className={styles["my-events-grid"]}>
                    {mockMyEvents.map((event) => (
                        <div key={event.id} className={styles["my-event-card"]}>
                            <div className={styles["my-event-card-aspects"]}>
                                <div className={styles["my-event-card-header"]}>
                                    <h3>{event.name}</h3>
                                    <div>
                                        <BaseIcon
                                            name={"FaCalendar"}
                                            size={20}
                                            color={"white"}
                                        />
                                    </div>
                                </div>
                                <div className={styles["my-event-card-info-container"]}>
                                    <div>
                                        <p className={styles["event-description"]}>{event.description}</p>
                                        <p className={styles["event-date"]}>Data: {new Date(event.date).toLocaleDateString()}</p>
                                    </div>
                                    <button className={styles["event-button"]}>Ver Detalhes</button>
                                </div>
                            </div>
                            <div className={styles["my-event-card-participants-container"]}>
                                {
                                    // avatares de Avaliadores, Gerentes e Administradores participando do evento
                                }
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}

export default MyEventsLayout;