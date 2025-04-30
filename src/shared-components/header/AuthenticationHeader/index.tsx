
import { BaseIconProps } from "../../../types/components/IconTypes";
import LogoApp from "../../logo/LogoApp";
import GenericButton from "../../toggle/button/GenericButton";
import "./styles.css";

interface AuthenticationHeaderProps {
    clearRole?: () => void;
    variant?: string;
}

const AuthenticationHeader = ({
    clearRole,
    variant = "custom-white"
}: AuthenticationHeaderProps) => {

    const changeRoleIcon: BaseIconProps = {
        name: "FaArrowRightArrowLeft",
        size: 18,
        color: 'white'
    }

    return (
        <div className="auth-header">
            <LogoApp type={"outline-white"} variant={variant}/>
            {
                clearRole &&
                <GenericButton
                    onClick={() => clearRole()}
                    textLabel={"Trocar cargo"}
                    iconRight={changeRoleIcon}
                    variant={"no-color"}
                />
            }
        </div>
    );
}

export default AuthenticationHeader;