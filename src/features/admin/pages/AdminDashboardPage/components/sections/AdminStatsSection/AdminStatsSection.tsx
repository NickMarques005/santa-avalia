import React from "react";
import { motion } from "framer-motion";
import AdminStatCard from "./components/AdminStatCard";
import { ADMIN_STAT_CARDS } from "../../../constants/adminDashboard.constants";
import { useGetAdminDashboardStats } from "@/features/admin/services/dashboard/adminDashboard.api";
import styles from "./AdminStatsSection.module.scss";

const AdminStatsSection: React.FC = () => {
    const { data } = useGetAdminDashboardStats();
    const stats = data?.data;

    return (
        <section className={styles.grid}>
            {ADMIN_STAT_CARDS.map(({ build, id, ...card }, i) => {
                const built = stats ? build(stats) : { value: "—", label: "", detail: "Carregando…" };
                return (
                    <motion.div
                        key={id}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                            delay: i * 0.07,
                            duration: 0.42,
                            ease: [0.22, 1, 0.36, 1],
                        }}
                    >
                        <AdminStatCard {...card} {...built} />
                    </motion.div>
                );
            })}
        </section>
    );
};

export default AdminStatsSection;
