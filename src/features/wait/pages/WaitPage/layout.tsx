
import { BaseLogoApp } from "@/shared/components/logo/BaseLogoApp";
import "./styles.css";
import { MoonLoader } from "react-spinners";

const WaitLayout = () => {

    return (
        <div className={"wait-container"}>
            <div className="wait-icon-wrapper">
                {/* Você pode adicionar o ícone de Loading e LogoApp aqui */}
                <div className="loading-icon">
                    <BaseLogoApp variant={"custom-presentation"} type={"outline-white"} showLabel={false} isLink={false} />
                </div>
                <div className={"wait-loader-icon"}>
                    <MoonLoader
                        color={"#FFFFFF"}
                        size={35}
                    />
                </div>
            </div>
            <div className={"wait-text-container"}>
                <span>{"Aguarde um momento..."}</span>
            </div>
        </div>
    )
};

export default WaitLayout;