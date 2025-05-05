import "./styles.css";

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
        <div className={"pending-events-container"}>
            <div className={"pending-events-wrapper"}>
                <div className={"pending-events-content-box"}>
                    <div className={"pending-events-main-title-container"}>
                        <h2>{"Eventos Pendentes"}</h2>
                        <span>
                            {"Veja os eventos que estão agendados."}
                        </span>
                    </div>
                    <div className={"pending-events-grid-container"}>
                        <div className={"pending-events-grid"}>
                            {mockPendingEvents.map((event) => (
                                <div key={event.id} className={"pending-event-card"}>
                                    <div className={"pending-event-card-title-container"}>
                                        <h3>{event.name}</h3>
                                    </div>
                                    <div className={"pending-event-card-info-container"}>
                                        <p className={"event-description"}>{event.description}</p>
                                        <p className={"event-date"}>Data: {new Date(event.date).toLocaleDateString()}</p>
                                        <button className={"event-button"}>Ver Detalhes</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                </div>

            </div>

        </div>
    )
}

export default PendingEventsLayout;