import images from "@/utils/ui/images/images";
import "./styles.css";
import { Link } from "react-router-dom";

interface CircleLogoAppProps {
    isLink?: boolean;
    showLabel?: boolean;
}

const CircleLogoApp = ({
    isLink = true,
    showLabel = true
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
                        <Link to="/">
                            {circleLogoContent}
                        </Link>
                    ) :
                    circleLogoContent
            }
        </>
    )
};

export default CircleLogoApp;