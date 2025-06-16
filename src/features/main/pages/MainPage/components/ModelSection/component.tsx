import images from '@/shared/utils/ui/images/images';
import styles from './ModelSection.module.scss';

const ModelSection = () => {
    const modelSectionImage = images.generic_images.background.main_background;

    return (
        <div className={styles.section}>
            <div className={styles.container}>
                <img
                    className={styles.image}
                    src={modelSectionImage}
                    alt="Imagem de Plano de Fundo Santa Avalia"
                />
            </div>
        </div>
    );
};

export default ModelSection;