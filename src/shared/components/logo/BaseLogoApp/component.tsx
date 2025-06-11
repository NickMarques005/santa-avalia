import images from "@/shared/utils/ui/images/images";
import Styled from "./component.styled";
import { BaseLogoAppProps } from "./types";

const BaseLogoApp: React.FC<BaseLogoAppProps> = ({
    showLabel = true,
    isLink = true,
    type = "default",
    navigateTo,
    variant
}) => {
    const getLogoImage = (logoType: string) => {
        switch (logoType) {
            case "default":
                return images.generic_images.logo.santaavalia_icon_default;
            case "outline-red":
                return images.generic_images.logo.santaavalia_icon_outline_red;
            case "outline-white":
                return images.generic_images.logo.santaavalia_icon_outline_white;
            default:
                return images.generic_images.logo.santaavalia_icon_default;
        }
    };

    const logoContent = (
        <Styled.LogoContainer className={variant}>
            <Styled.LogoImage src={getLogoImage(type)} alt="Logo SantaAvalia" />
            {showLabel && <Styled.LogoLabel variant={variant}>Santa Avalia</Styled.LogoLabel>}
        </Styled.LogoContainer>
    );

    return isLink ? (
        <Styled.LogoLinkWrapper onClick={navigateTo}>
            {logoContent}
        </Styled.LogoLinkWrapper>
    ) : (
        logoContent
    );
};

export default BaseLogoApp;
