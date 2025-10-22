import styles from './IllustrationEventsContainer.module.scss';
import images from '@/shared/utils/ui/images/images';

const IllustrationEventsContainer = () => {
    return (
        <div
            className={styles.wrapper}
        >
            <img
                src={images.main_images.illustration.main_page_highlights_illustration}
                alt="Ilustração de Eventos Santa Avalia"
                className={styles.illustration}
                draggable={false}
            />
        </div>
    );
};

export default IllustrationEventsContainer;