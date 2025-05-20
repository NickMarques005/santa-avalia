import styles from "./styles.module.css";

export interface ImportantNoticeFilterOption {
    label: string;
    value: "all" | "events" | "requests" | "forms" | "others";
}

const importantNoticeFilters: ImportantNoticeFilterOption[] = [
    { label: "Todos", value: "all" },
    { label: "Avisos de Eventos", value: "events" },
    { label: "Solicitações", value: "requests" },
    { label: "Formulários", value: "forms" },
    { label: "Outros", value: "others" },
];

interface ImportantNoticeFiltersProps {
    selected: ImportantNoticeFilterOption["value"];
    onChange: (value: ImportantNoticeFilterOption["value"]) => void;
}

const ImportantNoticeFilters = ({ selected, onChange }: ImportantNoticeFiltersProps) => {
    return (
        <div className={styles.filtersContainer}>
            {importantNoticeFilters.map((option) => (
                <button
                    key={option.value}
                    className={`${styles.filterButton} ${selected === option.value ? styles.active : ""}`}
                    onClick={() => onChange(option.value)}
                >
                    {option.label}
                </button>
            ))}
        </div>
    );
};

export default ImportantNoticeFilters;
