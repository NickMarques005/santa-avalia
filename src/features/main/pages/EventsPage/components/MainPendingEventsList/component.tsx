import { useState } from 'react';

import { MainPendingEventListProps } from './types';
import styles from './MainPendingEventList.module.scss';
import { MainPendingEventCard } from './components/MainPendingEventCard';
import MainPendingEventPaginationControls from './components/MainPendingEventPaginationControls/component';

const MainPendingEventList = ({ events }: MainPendingEventListProps) => {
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

      <MainPendingEventPaginationControls
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
      />
    </div>
  );
};

export default MainPendingEventList;
