import { GenericButton } from '@/shared/components/toggle/button/GenericButton';
import { SeeEventsContainerProps } from './types';
import styles from './SeeEventsContainer.module.scss';

const SeeEventsContainer = ({ goToEvents }: SeeEventsContainerProps) => {
    return (
        <div className={styles.container}>
            <GenericButton
                onClick={goToEvents}
                textLabel="Ver Eventos"
                iconRight={{
                    name: 'FaAngleRight',
                    color: 'white',
                }}
                variant="main"
            />
        </div>
    );
};

export default SeeEventsContainer;
