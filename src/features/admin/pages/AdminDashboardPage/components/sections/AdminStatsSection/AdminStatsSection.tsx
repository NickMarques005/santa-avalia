import React from "react";
import { motion } from "framer-motion";
import AdminStatCard from "./components/AdminStatCard";
import { ADMIN_STAT_CARDS } from "../../../constants/adminDashboard.constants";
import { AdminStatsSectionProps } from "./types";
import styles from "./AdminStatsSection.module.scss";

const AdminStatsSection: React.FC<AdminStatsSectionProps> = ({
    totalUsers,
    totalEvents,
    exportedReports,
    alertCount,
}) => {
    const valueMap: Record<string, number> = {
        users: totalUsers,
        events: totalEvents,
        reports: exportedReports,
        logs: alertCount,
    };

    return (
        <section className={styles.grid}>
            {ADMIN_STAT_CARDS.map((card, i) => (
                <motion.div
                    key={card.id}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                        delay: i * 0.07,
                        duration: 0.42,
                        ease: [0.22, 1, 0.36, 1],
                    }}
                >
                    <AdminStatCard
                        {...card}
                        value={valueMap[card.id] ?? card.value}
                    />
                </motion.div>
            ))}
        </section>
    );
};

export default AdminStatsSection;