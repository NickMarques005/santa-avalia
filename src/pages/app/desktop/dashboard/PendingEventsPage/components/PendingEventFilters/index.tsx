import { useState } from "react";
import styles from "./styles.module.css";

export interface EventFilterOption {
    label: string;
    value: "all" | "today" | "week" | "pending";
}

const eventFilterOptions: EventFilterOption[] = [
    { label: "Todos", value: "all" },
    { label: "Hoje", value: "today" },
    { label: "Essa semana", value: "week" },
    { label: "Aguardando aprovação", value: "pending" },
];

const PendingEventFilters = () => {
    const [selectedEventFilter, setSelectedEventFilter] = useState("all");

    return (
        <div className={styles.filtersContainer}>
            {eventFilterOptions.map((option) => (
                <button
                    key={option.value}
                    className={`${styles.filterButton} ${selectedEventFilter === option.value ? styles.active : ""}`}
                    onClick={() => setSelectedEventFilter(option.value)}
                >
                    {option.label}
                </button>
            ))}
        </div>
    );
};

export default PendingEventFilters;