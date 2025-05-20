import { useState } from "react";
import styles from "./styles.module.css";
import { BaseIcon } from "@/shared-components/icon/BaseIcon";

export interface SorterEventsOptions {
    label: string;
    value: "recent" | "oldest" | "name_asc" | "name_desc";
}

const sorterOptions: SorterEventsOptions[] = [
    { label: "Mais recentes", value: "recent" },
    { label: "Mais antigos", value: "oldest" },
    { label: "Nome A-Z", value: "name_asc" },
    { label: "Nome Z-A", value: "name_desc" },
];

const MyEventsSorter = () => {
    const [selectedSort, setSelectedSort] = useState("recent");

    return (
        <div className={styles.sorterContainer}>
            <BaseIcon name={"FaSort"} size={18} color={"#6b7280"} />
            <select
                value={selectedSort}
                onChange={(e) => setSelectedSort(e.target.value)}
                className={styles.sorterSelect}
            >
                {sorterOptions.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
            <BaseIcon name={"FaChevronDown"} size={15} color={"#6b7280"} />
        </div>
    );
};

export default MyEventsSorter;
