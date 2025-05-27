import images from "@/utils/ui/images/images";
import "./circleLogoApp.css";

interface CircleLogoAppProps {
    isLink?: boolean;
    showLabel?: boolean;
    navigateTo?: () => void;
}

const CircleLogoApp = ({
    isLink = true,
    showLabel = true,
    navigateTo
}: CircleLogoAppProps) => {

    const outlineWhiteLogoImage = images.generic_images.logo.santaavalia_icon_outline_white;

    const circleLogoContent = (<div className={"circle-logo-container"}>
        <div className={"circle-logo"}>
            <img src={outlineWhiteLogoImage} alt={"Imagem branca da logo do SantaAvalia"} />
        </div>
        {
            showLabel &&
            <span className={"circle-logo-label"}>
                {"SantaAvalia"}
            </span>
        }
    </div>)

    return (
        <>
            {
                isLink ?
                    (
                        <a onClick={navigateTo} className={"circle-logo-link-wrapper"}>
                            {circleLogoContent}
                        </a>
                    ) :
                    circleLogoContent
            }
        </>
    )
};

export default CircleLogoApp;