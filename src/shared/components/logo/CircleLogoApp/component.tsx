import images from "@/shared/utils/ui/images/images";
import Styled from "./component.styled";
import { CircleLogoAppProps } from "./types";

const CircleLogoApp: React.FC<CircleLogoAppProps> = ({
    isLink = true,
    showLabel = true,
    navigateTo
}) => {
    const outlineWhiteLogoImage = images.generic_images.logo.santaavalia_icon_outline_white;

    const circleLogoContent = (
        <Styled.CircleLogoContainer>
            <Styled.CircleLogo>
                <img src={outlineWhiteLogoImage} alt="Logo SantaAvalia branca" />
            </Styled.CircleLogo>
            {showLabel && <Styled.CircleLogoLabel>SantaAvalia</Styled.CircleLogoLabel>}
        </Styled.CircleLogoContainer>
    );

    return isLink ? (
        <Styled.CircleLogoLinkWrapper onClick={navigateTo}>
            {circleLogoContent}
        </Styled.CircleLogoLinkWrapper>
    ) : (
        circleLogoContent
    );
};

export default CircleLogoApp;
