import videos from '@/shared/utils/ui/videos/videos';
import styles from './ModelSection.module.scss';
import { motion } from 'framer-motion';

const ModelSection = () => {
    const modelSectionVideo = videos.main.main_page_idle_animation;

    return (
        <motion.div
            className={styles.section}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
                type: 'spring',
                stiffness: 80,
                damping: 10,
                bounce: 0.4,
                duration: 1.2,
                delay: 0.9,
            }}
        >
            <div className={styles.container}>
                <video
                    className={styles.idleAnimation}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                >
                    <source src={modelSectionVideo} type="video/webm" />
                    Seu navegador não suporta vídeo.
                </video>
            </div>
        </motion.div>
    );
};

export default ModelSection;
