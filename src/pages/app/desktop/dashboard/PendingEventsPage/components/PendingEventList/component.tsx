import { PendingEventCard } from "../PendingEventCard";
import * as Styled from "./component.styled";
import mockPendingEvents from "@/shared/mocks/pendingEventsMockData";

const PendingEventList = () => {
  return (
    <Styled.ListContainer>
      {mockPendingEvents.map((event) => (
        <PendingEventCard key={event._id} event={event} />
      ))}
    </Styled.ListContainer>
  );
};

export default PendingEventList;
