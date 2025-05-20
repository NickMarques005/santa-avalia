import { useState } from "react";
import styles from "./styles.module.css";

export interface MyEventFilterOption {
    label: string;
    value: "all" | "in_progress" | "pending" | "finished" | "draft";
}

const myEventFilterOptions: MyEventFilterOption[] = [
    { label: "Todos", value: "all" },
    { label: "Em andamento", value: "in_progress" },
    { label: "Pendentes", value: "pending" },
    { label: "Encerrados", value: "finished" },
    { label: "Rascunhos", value: "draft" },
];

const MyEventsFilters = () => {
    const [selectedFilter, setSelectedFilter] = useState<MyEventFilterOption["value"]>("all");

    return (
        <div className={styles.filtersContainer}>
            {myEventFilterOptions.map((option) => (
                <button
                    key={option.value}
                    className={`${styles.filterButton} ${selectedFilter === option.value ? styles.active : ""}`}
                    onClick={() => setSelectedFilter(option.value)}
                >
                    {option.label}
                </button>
            ))}
        </div>
    );
};

export default MyEventsFilters;