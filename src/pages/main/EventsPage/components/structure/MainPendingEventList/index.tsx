import { useState } from 'react';

import styles from './mainPendingEventsList.module.css';
import MainPaginationControls from '../MainPendingEventPaginationControl';
import MainPendingEventCard from '../MainPendingEventCard';
import { AcademicStructure } from '@/types/features/event/EventTypes';

type MainPendingEventsListProps = {
    events: AcademicStructure[];
};

const MainPendingEventsList = ({ events }: MainPendingEventsListProps) => {
    const itemsPerPage = 5;
    const totalPages = Math.ceil(events.length / itemsPerPage);
    const [currentPage, setCurrentPage] = useState(1);

    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentEvents = events.slice(startIndex, startIndex + itemsPerPage);

    return (
        <div className={styles.listContainer}>
            <div className={styles.cardsGrid}>
                {currentEvents.map(event => (
                    <MainPendingEventCard
                        key={event._id}
                        title={event.name}
                        date={event.startDate}
                        description={event.description}
                        location={event.location}
                    />
                ))}
            </div>
            <MainPaginationControls
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
            />
        </div>
    );
};

export default MainPendingEventsList;
