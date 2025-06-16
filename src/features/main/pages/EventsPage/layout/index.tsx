import styles from './EventsLayout.module.scss';
import { BaseDivider } from '@/shared/components/divider/BaseDivider';
import { MainCompletedEventList } from '../components/MainCompletedEventsList';
import { MainPendingEventsList } from '../components/MainPendingEventsList';
import { WaveBackground } from '@/features/main/components/WaveBackground';
import { EventsLayoutProps } from './types';

export const EventsLayout = ({
    pendingEvents,
    completedEvents
}: EventsLayoutProps) => {
  return (
    <main className={styles.mainContainer}>
      <div className={styles.wrapper}>
        <WaveBackground topOffset={'26rem'} />
      </div>

      <div className={styles.contentContainer}>
        <div className={styles.pendingEventsCard}>
          <div className={styles.titleContainer}>
            <h2>Eventos Pendentes</h2>
          </div>
          <BaseDivider />
          <MainPendingEventsList events={pendingEvents} />
        </div>

        <div className={styles.eventCompletedContainer}>
          <div className={styles.completedEventsTitleContainer}>
            <h2>Últimos Eventos Concluídos</h2>
          </div>
          <BaseDivider />
          <MainCompletedEventList events={completedEvents} />
        </div>
      </div>
    </main>
  );
};
