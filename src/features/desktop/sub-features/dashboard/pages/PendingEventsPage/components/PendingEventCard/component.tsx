import { BaseIcon } from "@/shared/components/icon/BaseIcon";
import { formatFullDateTime, formatHourFromISOString } from "@/shared/utils/date/formatDate";
import { EventMembersPreview } from "../EventMembersPreview";
import { PendingEventCardProps } from "./types";
import * as Styled from "./component.styled";

const PendingEventCard = ({ event }: PendingEventCardProps) => {
  const hasValidImage = !!event.image && event.image.trim() !== "";

  return (
    <Styled.Card>
      <Styled.CardInfoWrapper>
        <Styled.InfoContainer>
          <Styled.DateContainer>
            <Styled.DateText>{event.startDate && formatFullDateTime(event.startDate)}</Styled.DateText>
          </Styled.DateContainer>

          <Styled.ContentContainer>
            <Styled.EventTitle>{event.name}</Styled.EventTitle>
            <Styled.Description>{event.description}</Styled.Description>

            <Styled.InfoRowsContainer>
              <Styled.InfoRow>
                <BaseIcon name="FaLocationDot" size={16} color="#939393" />
                <Styled.InfoText>{event.location}</Styled.InfoText>
              </Styled.InfoRow>
              <Styled.InfoRow>
                <BaseIcon name="FaClock" size={16} color="#939393" />
                <Styled.InfoText>{event.startDate && formatHourFromISOString(event.startDate)}</Styled.InfoText>
              </Styled.InfoRow>
            </Styled.InfoRowsContainer>
          </Styled.ContentContainer>

          <Styled.SeeDetailsButton>Ver Detalhes</Styled.SeeDetailsButton>
        </Styled.InfoContainer>

        <Styled.EventImageContainer>
          {hasValidImage ? (
            <Styled.EventImage src={event.image} alt={event.name} />
          ) : (
            <Styled.PlaceholderIconContainer>
              <BaseIcon name="FaCalendar" size={30} color="#fff" />
            </Styled.PlaceholderIconContainer>
          )}
        </Styled.EventImageContainer>
      </Styled.CardInfoWrapper>

      <Styled.CardMembersContainer>
        <EventMembersPreview members={event.members || []} />
      </Styled.CardMembersContainer>
    </Styled.Card>
  );
};

export default PendingEventCard;