import { BaseLogoApp } from "@/shared/components/logo/BaseLogoApp";
import { useMainNavigation } from "@/shared/hooks/navigation/nav-types/useMainNavigation";
import * as Styled from "./component.styled";
import { BaseIcon } from "@/shared/components/icon/BaseIcon";

const MainPageHeaderMobile: React.FC = () => {
    const { navigateToMainRoot } = useMainNavigation();

    return (
        <Styled.Header>
            <BaseLogoApp isLink navigateTo={navigateToMainRoot} />
            <Styled.MenuButton>
                <BaseIcon name={"FaBars"} size={25} color={"#ad4040"} />
            </Styled.MenuButton>
        </Styled.Header>
    );
};

export default MainPageHeaderMobile;
