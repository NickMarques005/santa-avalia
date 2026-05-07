import Button from "@/shared/components/controls/toggle/button/Button";
import React from "react";
import { motion, Variants } from "framer-motion";
import { FaCalendarDays, FaCircleDot, FaLocationDot } from "react-icons/fa6";
import { MdArrowOutward } from "react-icons/md";
import { LuClipboardList } from "react-icons/lu";
import images from "@/shared/utils/ui/images/images";
import styles from "./EventSlideCard.module.scss";
import { EventSlideCardProps } from "./types";

const contentVariants: Variants = {
    hidden: { opacity: 0, y: 16 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: i * 0.07 + 0.15,
            duration: 0.38,
            ease: [0.22, 1, 0.36, 1],
        },
    }),
};

const EventSlideCard: React.FC<EventSlideCardProps> = ({ event }) => {
    return (
        <div className={styles.card}>
            {/* Background image layer */}
            <div className={styles.bgLayer}>
                <img
                    src={images.home_images.illustrations.home_events_background}
                    alt="Background Evento em andamento"
                    className={styles.bgImage}
                />
            </div>

            {/* Seahorse decorativo */}
            <img
                src={images.home_images.illustrations.home_events_seahorse}
                alt=""
                aria-hidden
                className={styles.seahorse}
            />

            {/* Gradient overlays */}
            <div className={styles.gradientOverlay} />
            <div className={styles.gradientSides} />

            {/* Content */}
            <div className={styles.content}>
                <motion.div
                    className={styles.topRow}
                    custom={0}
                    variants={contentVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <span className={styles.chip}>
                        <FaCircleDot className={styles.chipDot} />
                        Em andamento
                    </span>
                    <span className={styles.period}>
                        <FaCalendarDays size={12} />
                        {event.periodLabel}
                    </span>
                </motion.div>

                <motion.h2
                    className={styles.title}
                    custom={1}
                    variants={contentVariants}
                    initial="hidden"
                    animate="visible"
                >
                    {event.name}
                </motion.h2>

                {event.locationLabel && (
                    <motion.p
                        className={styles.location}
                        custom={2}
                        variants={contentVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        <FaLocationDot />
                        {event.locationLabel}
                    </motion.p>
                )}

                {event.pendingEvaluations !== undefined && (
                    <motion.div
                        className={styles.pendingBadge}
                        custom={3}
                        variants={contentVariants}
                        initial="hidden"
                        animate="visible"
                    >
                        <LuClipboardList />
                        <span>
                            <strong>{event.pendingEvaluations}</strong>{" "}
                            {event.pendingEvaluations === 1
                                ? "avaliação pendente"
                                : "avaliações pendentes"}
                        </span>
                    </motion.div>
                )}

                <motion.div
                    className={styles.actions}
                    custom={4}
                    variants={contentVariants}
                    initial="hidden"
                    animate="visible"
                >
                    <Button variant="outline" scheme="white" onClick={() => {}}>Ver Detalhes</Button>
                    <Button scheme="white" onClick={() => {}}>Ir para Avaliações
                        <MdArrowOutward size={15} /></Button>
                </motion.div>
            </div>

            {/* Image wrap — card-level animation (scale/fade in) */}
            <motion.div
                className={styles.imageWrap}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
                {event.imageUrl ? (
                    <img src={event.imageUrl} alt={event.name} className={styles.img} />
                ) : (
                    <img
                        src={images.event_images.logo.santaavalia_event_icon_transparency}
                        alt="event-icon"
                        className={styles.iconImg}
                    />
                )}
            </motion.div>
        </div>
    );
};

export default EventSlideCard;