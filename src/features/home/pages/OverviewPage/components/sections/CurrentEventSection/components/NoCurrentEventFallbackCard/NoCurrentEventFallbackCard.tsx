import Button from "@/shared/components/controls/toggle/button/Button";
import React from "react";
import { motion, Variants } from "framer-motion";
import images from "@/shared/utils/ui/images/images";
import styles from "./NoCurrentEventFallbackCard.module.scss";
import { LuPlus } from "react-icons/lu";
import { useResponsive } from "@/app/contexts/global/ui/ResponsiveContext";

const contentVariants: Variants = {
    hidden: { opacity: 0, y: 18 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: i * 0.08 + 0.1,
            duration: 0.42,
            ease: [0.22, 1, 0.36, 1],
        },
    }),
};

interface NoCurrentEventFallbackCardProps {
    onCreateEvent?: () => void;
}

const NoCurrentEventFallbackCard: React.FC<NoCurrentEventFallbackCardProps> = ({
    onCreateEvent,
}) => {
    const { isTabletSmallDown } = useResponsive();

    return (
        <motion.div
            className={styles.card}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        >
            {/* Background — desktop only */}
            <div className={styles.bgGradient} />
            <div className={styles.bgVignette} />
            <div className={styles.bgSphere} />

            <div className={styles.bgLayer}>
                <img
                    src={images.home_images.illustrations.home_no_events_seahorse}
                    alt="Imagem de fundo de fallback"
                    className={styles.seahorseImage}
                />
            </div>

            {/* Header */}
            <motion.div
                className={styles.headerContainer}
                initial={{ opacity: 0, x: -20, scale: 0.93 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                transition={{ delay: 0.15, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
                <div className={styles.headerSphere} />

                <div className={styles.logoWrap}>
                    <div className={styles.logoInner}>
                        <img
                            src={images.event_images.logo.santaavalia_event_vector_icon}
                            alt="SantaAvalia logo"
                            className={styles.logoImg}
                        />
                    </div>
                    <div className={styles.logoSheen} />
                </div>

                <div className={styles.mobileBgLayer}>
                    <img
                        src={images.home_images.illustrations.home_no_events_seahorse}
                        alt="Imagem de fundo de fallback"
                        className={styles.seahorseImage}
                    />
                </div>
            </motion.div>

            {/* Body */}
            <div className={styles.bodyContainer}>
                <div className={styles.content}>
                    <motion.h2
                        className={styles.title}
                        custom={1}
                        variants={contentVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        Nenhum evento
                        <br />
                        <span className={styles.titleAccent}>no momento</span>
                    </motion.h2>

                    <motion.p
                        className={styles.subtitle}
                        custom={2}
                        variants={contentVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        Não há eventos em andamento ou concluídos recentemente.
                        Crie um novo evento para começar a avaliar.
                    </motion.p>
                </div>

                <motion.div
                    className={styles.ctaWrap}
                    custom={3}
                    variants={contentVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <Button scheme={isTabletSmallDown ? "primary" : "white"} onClick={onCreateEvent ?? (() => { })}>Criar Novo Evento
                        <LuPlus size={16} /></Button>
                </motion.div>
            </div>
        </motion.div>
    );
};

export default NoCurrentEventFallbackCard;