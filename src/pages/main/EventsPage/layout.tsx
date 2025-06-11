import DefaultDivider from '@/shared/components/divider/BaseDivider';
import WaveBackground from '../shared-page-structures/background/WaveBackground';
import styles from './eventsLayout.module.css';
import MainPendingEventsList from './components/MainPendingEventsList';
import { mockEvents } from '@/shared/mocks/overviewMockData';
import { mockCompletedEvents } from '@/shared/mocks/completedEventsMockData';
import MainCompletedEventList from './components/MainCompletedEventsList';

const EventsLayout = () => {
    return (
        <main className={styles.mainContainer}>
            <div className={styles.wrapper}>
                <WaveBackground topOffset={"26rem"} />
            </div>
            <div className={styles.contentContainer}>
                <div className={styles.pendingEventsCard}>
                    <div className={styles.titleContainer}>
                        <h2>Eventos Pendentes</h2>
                    </div>
                    <DefaultDivider />
                    <MainPendingEventsList events={mockEvents} />
                </div>

                <div className={styles.eventCompletedContainer}>
                    <div className={styles.completedEventsTitleContainer}>
                        <h2>Últimos Eventos Concluídos</h2>
                    </div>
                    <DefaultDivider />
                    <MainCompletedEventList events={mockCompletedEvents} />
                </div>
            </div>
        </main>
    );
};

export default EventsLayout;
