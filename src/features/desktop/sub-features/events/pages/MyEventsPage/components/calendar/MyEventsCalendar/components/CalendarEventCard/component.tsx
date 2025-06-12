import { BaseIcon } from "@/shared/components/icon/BaseIcon";
import { formatHourFromISOString } from "@/shared/utils/date/formatDate";
import { AvatarGroup } from "@/shared/components/avatar/AvatarGroup";
import * as Styled from "./component.styled";
import { CalendarEventCardProps } from "./types";
import { BaseDivider } from "@/shared/components/divider/BaseDivider";

const CalendarEventCard = ({ event }: CalendarEventCardProps) => {
  const { name, description, startDate, location, image, members } = event;

  const hasValidImage = !!image && image.trim() !== "";

  return (
    <Styled.Card>
      <Styled.CardHeader>
        {hasValidImage && <Styled.EventImage src={image} alt={name} />}

        <Styled.CardHeaderOverlay>
          <Styled.EventIconWrapper>
            <Styled.PlaceholderIconContainer>
              <BaseIcon name="FaCalendar" size={14} color="#fff" />
            </Styled.PlaceholderIconContainer>
          </Styled.EventIconWrapper>

          <Styled.Title>{name}</Styled.Title>
        </Styled.CardHeaderOverlay>
      </Styled.CardHeader>

      <Styled.CardInfo>
        <Styled.Description>{description || "Sem descrição"}</Styled.Description>

        <Styled.InfoRow>
          <BaseIcon name="FaLocationDot" size={15} color="#888" />
          <Styled.InfoText>{location || "Escolha uma localização"}</Styled.InfoText>
        </Styled.InfoRow>

        <Styled.InfoRow>
          <BaseIcon name="FaClock" size={15} color="#888" />
          <Styled.InfoText>
            {startDate ? formatHourFromISOString(startDate) : "Escolha uma data"}
          </Styled.InfoText>
        </Styled.InfoRow>

        <BaseDivider />

        {members?.length > 0 && <AvatarGroup size={34} members={members} maxVisible={2} />}
      </Styled.CardInfo>
    </Styled.Card>
  );
};

export default CalendarEventCard;
