import * as Styled from "./component.styled";
import { MyEventCardListType } from "./components/MyEventCardListType";
import { MyEventsListProps } from "./types";

const MyEventsList = ({ events }: MyEventsListProps) => {
    if (events.length === 0) {
        return <Styled.EmptyMessage>Nenhum evento encontrado.</Styled.EmptyMessage>;
    }

    return (
        <Styled.EventsListContainer>
            {events.map((event) => (
                <MyEventCardListType key={event._id} event={event} />
            ))}
        </Styled.EventsListContainer>
    );
};

export default MyEventsList;
