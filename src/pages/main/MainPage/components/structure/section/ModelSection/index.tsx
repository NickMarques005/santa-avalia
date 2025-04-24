import images from "../../../../../../../utils/ui/images/images";
import './styles.css';

const ModelSection = () => {

    const modelSectionImage = images.generic_images.background.main_background;

    return (
        <div className={"model-section"}>
            <div className={"model-container"}>
                <img src={modelSectionImage} className={'main-model-section'} alt={"Imagem de Plano de Fundo Santa Avalia"} />
            </div>
        </div>
    )
}

export default ModelSection;