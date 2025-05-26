import images from "../../../../../../../utils/ui/images/images";
import styles from './modelSection.module.css';

const ModelSection = () => {
    const modelSectionImage = images.generic_images.background.main_background;

    return (
        <div className={styles.modelSection}>
            <div className={styles.modelContainer}>
                {<img
                    src={modelSectionImage}
                    className={styles.mainModelSection}
                    alt="Imagem de Plano de Fundo Santa Avalia"
                />}
            </div>
        </div>
    );
};

export default ModelSection;
