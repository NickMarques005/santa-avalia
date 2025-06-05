import { GenericButton } from '@/shared-components/toggle/button/GenericButton';
import { SeeEventsContainerProps } from './types';
import * as Styled from './SeeEventsContainer.styled';

const SeeEventsContainer = ({ goToEvents }: SeeEventsContainerProps) => {
    return (
        <Styled.Container>
            <GenericButton
                onClick={goToEvents}
                textLabel="Ver Eventos"
                iconRight={{
                    name: 'FaAngleRight',
                    color: 'white',
                }}
                variant="main"
            />
        </Styled.Container>
    );
};

export default SeeEventsContainer;