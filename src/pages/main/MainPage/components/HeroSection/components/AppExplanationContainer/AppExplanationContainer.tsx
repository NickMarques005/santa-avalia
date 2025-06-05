import * as Styled from './AppExplanationContainer.styled';
import { AppExplanationContainerProps } from './types';

const AppExplanationContainer = ({
    title,
    subtitle,
}: AppExplanationContainerProps) => {
    return (
        <Styled.Container>
            <Styled.Title>{title}</Styled.Title>
            <Styled.Subtitle>{subtitle}</Styled.Subtitle>
        </Styled.Container>
    );
};

export default AppExplanationContainer;
