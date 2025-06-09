
import { MyEventCard } from "../../shared/MyEventCard";
import * as Styled from "./component.styled";
import { MyEventsGridProps } from "./types";

const MyEventsGrid = ({ events }: MyEventsGridProps) => {
  return (
    <Styled.GridContainer>
      <Styled.Grid>
        {events.map((event) => (
          <MyEventCard key={event._id} event={event} />
        ))}
      </Styled.Grid>
    </Styled.GridContainer>
  );
};

export default MyEventsGrid;
