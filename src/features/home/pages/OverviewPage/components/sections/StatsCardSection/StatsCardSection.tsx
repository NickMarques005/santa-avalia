import React from "react";
import styles from "./StatsCardSection.module.scss";
import OverviewStatCard from "./components/OverviewStatCard";
import { overviewStatCardItems } from "@/features/home/constants/overviewStatCardItems";

const StatsCardSection: React.FC = () => {
    return (
        <div className={styles.section}>
            <div className={styles.grid}>
                {overviewStatCardItems.map((card, i) => (
                    <OverviewStatCard key={i} {...card} />
                ))}
            </div>
        </div>
    );
};

export default StatsCardSection;