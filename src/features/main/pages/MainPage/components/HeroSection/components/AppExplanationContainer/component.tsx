import styles from './AppExplanationContainer.module.scss';
import { AppExplanationContainerProps } from './types';

const AppExplanationContainer = ({ title, subtitle }: AppExplanationContainerProps) => {
    return (
        <div className={styles.container}>
            <h1 className={styles.title}>{title}</h1>
            <h3 className={styles.subtitle}>{subtitle}</h3>
        </div>
    );
};

export default AppExplanationContainer;