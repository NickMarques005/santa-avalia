import images from '../../../../../shared/utils/ui/images/images';
import * as Styled from './ModelSection.styled';

const ModelSection = () => {
    const modelSectionImage = images.generic_images.background.main_background;

    return (
        <Styled.Section>
            <Styled.Container>
                <Styled.Image
                    src={modelSectionImage}
                    alt="Imagem de Plano de Fundo Santa Avalia"
                />
            </Styled.Container>
        </Styled.Section>
    );
};

export default ModelSection;
