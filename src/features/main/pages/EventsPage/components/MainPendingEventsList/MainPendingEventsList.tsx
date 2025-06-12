import { useState } from 'react';

import { MainPendingEventsListProps } from './types';
import { ListContainer, CardsGrid } from './MainPendingEventsList.styled';
import { MainPendingEventCard } from './components/MainPendingEventCard';
import MainPendingEventPaginationControls from './components/MainPendingEventPaginationControls/MainPendingEventPaginationControls';


const MainPendingEventsList = ({ events }: MainPendingEventsListProps) => {
    const itemsPerPage = 5;
    const totalPages = Math.ceil(events.length / itemsPerPage);
    const [currentPage, setCurrentPage] = useState(1);

    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentEvents = events.slice(startIndex, startIndex + itemsPerPage);

    return (
        <ListContainer>
            <CardsGrid>
                {currentEvents.map(event => (
                    <MainPendingEventCard
                        key={event._id}
                        title={event.name}
                        date={event.startDate}
                        description={event.description}
                        location={event.location}
                    />
                ))}
            </CardsGrid>
            <MainPendingEventPaginationControls
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
            />
        </ListContainer>
    );
};

export default MainPendingEventsList;
