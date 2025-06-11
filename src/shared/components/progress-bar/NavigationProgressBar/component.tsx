import { useNavigationProgressBar } from "./hooks/useNavigationProgressBar";
import * as Styled from "./component.styled";

const NavigationProgressBar: React.FC = () => {
    const { progressRef } = useNavigationProgressBar();

    return <Styled.ProgressBar ref={progressRef} />;
};

export default NavigationProgressBar;
