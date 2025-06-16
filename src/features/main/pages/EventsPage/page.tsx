import { mockEvents } from '@/shared/mocks/overviewMockData';
import { EventsLayout } from './layout';
import { mockCompletedEvents } from '@/shared/mocks/completedEventsMockData';

const EventsPage = () => {

    return <EventsLayout
        pendingEvents={mockEvents}
        completedEvents={mockCompletedEvents}
    />;
};

export default EventsPage;