import LogoApp from "../LogoApp/index";
import "./styles.css";

const CircleLogoApp = () => {
    return (
        <div className={"circle-logo-container"}>
            <LogoApp
                type={"outline-white"}
                showLabel={false}
                isLink={false}
            />
        </div>
    )
};

export default CircleLogoApp;