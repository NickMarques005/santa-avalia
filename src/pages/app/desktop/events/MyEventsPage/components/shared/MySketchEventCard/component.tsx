import { BaseIcon } from "@/shared/components/icon/BaseIcon";
import * as Styled from "./component.styled";
import { MySketchEventCardProps } from "./types";
import { BaseDivider } from "@/shared/components/divider/BaseDivider";

const MySketchEventCard = ({ event, onEdit }: MySketchEventCardProps) => {
  const hasImage = !!event.image?.trim();

  return (
    <Styled.Card>
      <Styled.CardHeader>
        <Styled.CardHeaderOverlay>
          <Styled.HeaderLeft>
            <Styled.EventImageContainer>
              {hasImage ? (
                <Styled.EventImage src={event.image!} alt={event.name} />
              ) : (
                <Styled.PlaceholderIconContainer>
                  <BaseIcon name="FaPenToSquare" size={20} color="#fff" />
                </Styled.PlaceholderIconContainer>
              )}
            </Styled.EventImageContainer>
            <Styled.CardNameTitle>{event.name}</Styled.CardNameTitle>
          </Styled.HeaderLeft>

          <Styled.MoreButton onClick={() => onEdit?.(event)} aria-label="Editar rascunho">
            <BaseIcon name="FaEllipsisVertical" size={18} color="#fff" />
          </Styled.MoreButton>
        </Styled.CardHeaderOverlay>
      </Styled.CardHeader>

      <Styled.CardInfo>
        <Styled.Description>{event.description || "Sem descrição..."}</Styled.Description>
        <BaseDivider />

        <Styled.InfoRowsContainer>
          <Styled.InfoRow>
            <BaseIcon name="FaCalendarDays" size={16} color="#666" />
            <Styled.InfoText>
              {event.startDate
                ? new Date(event.startDate).toLocaleDateString()
                : "Data não definida"}
            </Styled.InfoText>
          </Styled.InfoRow>

          <Styled.InfoRow>
            <BaseIcon name="FaLocationDot" size={16} color="#666" />
            <Styled.InfoText>{event.location || "Local não definido"}</Styled.InfoText>
          </Styled.InfoRow>
        </Styled.InfoRowsContainer>

        <BaseDivider />

        <Styled.MembersContainer>
          <BaseIcon name="FaUsers" size={16} color="#666" />
          <Styled.MembersText>
            {event.members.length}{" "}
            {event.members.length === 1 ? "membro" : "membros"} no rascunho
          </Styled.MembersText>
        </Styled.MembersContainer>

        <Styled.EditButton onClick={() => onEdit?.(event)}>
          <BaseIcon name="FaPencil" size={16} color="#fff" />
          <span>Editar Rascunho</span>
        </Styled.EditButton>
      </Styled.CardInfo>
    </Styled.Card>
  );
};

export default MySketchEventCard;
