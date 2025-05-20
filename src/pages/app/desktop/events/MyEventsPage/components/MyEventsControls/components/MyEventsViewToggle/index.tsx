import { useState } from "react";
import styles from "./styles.module.css";
import { BaseIcon } from "@/shared-components/icon/BaseIcon";

const MyEventsViewToggle = () => {
    const [viewMode, setViewMode] = useState<"grid" | "list" | "calendar">("grid");

    return (
        <div className={styles.viewToggle}>
            <button
                className={viewMode === "grid" ? styles.active : ""}
                onClick={() => setViewMode("grid")}
                aria-label="Visualizar em grade"
            >
                <BaseIcon name="FaGrip" size={18} />
            </button>
            <button
                className={viewMode === "list" ? styles.active : ""}
                onClick={() => setViewMode("list")}
                aria-label="Visualizar em lista"
            >
                <BaseIcon name="FaList" size={18} />
            </button>
            <button
                className={viewMode === "calendar" ? styles.active : ""}
                onClick={() => setViewMode("calendar")}
                aria-label="Visualizar em calendário"
            >
                <BaseIcon name="FaCalendar" size={18} />
            </button>
        </div>
    );
};

export default MyEventsViewToggle;