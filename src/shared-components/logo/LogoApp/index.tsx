import "./logoApp.css";
import images from "@utils/ui/images/images";
import { Link } from "react-router-dom";

interface LogoProps {
    showLabel?: boolean;
    isLink?: boolean;
    type?: 'default' | 'outline-red' | 'outline-white';
    variant?: string;
    navigateTo?: () => void;
}

const LogoApp = ({
    showLabel = true,
    isLink = true,
    type = 'default',
    navigateTo,
    variant
}: LogoProps) => {

    const verifyLogoImage = (logoType: string) => {
        let image;

        switch (logoType) {
            case 'default':
                image = images.generic_images.logo.santaavalia_icon_default;
                break;
            case 'outline-red':
                image = images.generic_images.logo.santaavalia_icon_outline_red;
                break;
            case 'outline-white':
                image = images.generic_images.logo.santaavalia_icon_outline_white;
                break;
            default:
                image = images.generic_images.logo.santaavalia_icon_default;
        }
        return image;
    };

    const logoContent = (
        <div className={variant ? `logo ${variant}` : `logo`}>
            <img src={verifyLogoImage(type)} alt="Unisanta Logo" className="logo-image" />
            {showLabel && <span>Santa Avalia</span>}
        </div>
    );

    return isLink ? (
        <a onClick={navigateTo} className="logo-link-wrapper">
            {logoContent}
        </a>
    ) : (
        logoContent
    );
}

export default LogoApp;