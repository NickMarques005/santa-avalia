import { BaseIcon } from "@/shared/components/icon/BaseIcon";
import * as Styled from "./component.styled";
import { BaseDivider } from "@/shared/components/divider/BaseDivider";
import { MyEventCardProps } from "./types";

const MyEventCard = ({ event }: MyEventCardProps) => {
  const hasValidImage = !!event.image && event.image.trim() !== "";

  return (
    <Styled.Card $isSketch={!event.isPublished}>
      <Styled.CardHeader $isSketch={!event.isPublished}>
        <Styled.CardHeaderOverlay>
          <Styled.HeaderLeft>
            <Styled.EventImageContainer>
              {hasValidImage ? (
                <Styled.EventImage src={event.image} alt={event.name} />
              ) : (
                <Styled.PlaceholderIconContainer>
                  <BaseIcon
                    name={event.isPublished ? "FaCalendar" : "FaPenToSquare"}
                    size={20}
                    color={event.isPublished ? "#fff" : "#feecec"}
                  />
                </Styled.PlaceholderIconContainer>
              )}
            </Styled.EventImageContainer>
            <Styled.CardNameTitle>{event.name}</Styled.CardNameTitle>
          </Styled.HeaderLeft>
          <BaseIcon name="FaEllipsisVertical" hasHover={true} size={20} color="white" />
        </Styled.CardHeaderOverlay>
      </Styled.CardHeader>

      <Styled.CardInfo>
        <Styled.Description>{event.description || "Adicione uma descrição"}</Styled.Description>

        <BaseDivider/>

        <Styled.InfoRowsContainer>
          <Styled.InfoRow>
            <BaseIcon name="FaCalendarDays" size={16} color="#939393" />
            <Styled.InfoText>
              {event.startDate ? new Date(event.startDate).toLocaleDateString() : "Escolha uma data"}
            </Styled.InfoText>
          </Styled.InfoRow>

          <Styled.InfoRow>
            <BaseIcon name="FaLocationDot" size={16} color="#939393" />
            <Styled.InfoText>{event.location || "Escolha um local"}</Styled.InfoText>
          </Styled.InfoRow>
        </Styled.InfoRowsContainer>

        <BaseDivider />

        <Styled.MembersContainer>
          <BaseIcon name="FaUsers" size={16} color="#939393" />
          <Styled.MembersText>
            {event.members.length} membro{event.members.length !== 1 ? "s" : ""} participando
          </Styled.MembersText>
        </Styled.MembersContainer>

        <Styled.ActionButton>
          {event.isPublished ? (
            "Ver Detalhes"
          ) : (
            <>
              <BaseIcon name="FaPencil" size={16} color="#f7f7f7" />
              Editar
            </>
          )}
        </Styled.ActionButton>
      </Styled.CardInfo>
    </Styled.Card>
  );
};

export default MyEventCard;
