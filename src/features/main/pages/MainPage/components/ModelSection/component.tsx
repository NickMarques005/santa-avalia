
import videos from '@/shared/utils/ui/videos/videos';
import styles from './ModelSection.module.scss';

const ModelSection = () => {
    const modelSectionVideo = videos.main.main_page_idle_animation

    return (
        <div className={styles.section}>
            <div className={styles.container}>
                <video
                    className={styles.idleAnimation}
                    autoPlay
                    muted
                    loop
                    playsInline
                
                >
                    <source src={modelSectionVideo} type="video/webm" />
                    Seu navegador não suporta vídeo.
                </video>
            </div>
        </div>
    );
};

export default ModelSection;