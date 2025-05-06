import styles from "./pending-events.module.css";

const mockPendingEvents = [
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

const PendingEventsLayout = () => {

    return (
        <div className={styles["pending-events-container"]}>
            <div className={styles["pending-events-wrapper"]}>

                <div className={styles["pending-events-header"]}>
                    <div className={styles[""]}>
                        <h2>{"Eventos Pendentes"}</h2>
                        <span>
                            {"Veja os eventos que estão agendados."}
                        </span>
                    </div>
                    <div className={styles[""]}>

                    </div>
                </div>
                <div className={styles["pending-events-content-box"]}>
                    <div className={styles["pending-events-grid-container"]}>
                        <div className={styles["pending-events-info"]}>
                            {
                                mockPendingEvents.map((event) => (
                                    <div key={event.id} className={styles["pending-event-card"]}>

                                        <div className={styles["pending-event-card-info-container"]}>
                                            <p className={styles["event-date"]}>Data: {new Date(event.date).toLocaleDateString()}</p>
                                            <div className={styles["pending-event-card-title-container"]}>
                                                <h3>{event.name}</h3>
                                            </div>
                                            <p className={styles["event-description"]}>{event.description}</p>

                                            <button className={styles["event-button"]}>Ver Detalhes</button>
                                        </div>
                                    </div>
                                ))

                            }
                        </div>
                    </div>

                </div>

            </div>

        </div>
    )
}

export default PendingEventsLayout;