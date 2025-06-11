import { BaseIcon } from "@/shared/components/icon/BaseIcon";
import { formatHourFromISOString } from "@/shared/utils/date/formatDate";
import { NotificationCardProps } from "./types";
import * as Styled from "./component.styled";

const typeMap = {
  chat: { icon: "FaMessage", gradient: "linear-gradient(135deg, #4facfe, #00f2fe)" },
  form: { icon: "FaFileLines", gradient: "linear-gradient(135deg, #9a93fb, #4245e3)" },
  event: { icon: "FaCalendarDay", gradient: "linear-gradient(135deg, #e9437a, #a32121)" },
  solicitation: { icon: "FaUserPlus", gradient: "linear-gradient(135deg, #ff7591, #d13d3f)" },
  update: { icon: "FaArrowsRotate", gradient: "linear-gradient(135deg, #ff9966, #ff5e62)" },
};

const NotificationCard = ({ notification, isLastItem }: NotificationCardProps) => {
  const { title, message, createdAt, properties, new: isNew } = notification;
  const type = properties.type;

  const iconName = typeMap[type]?.icon || "FaBell";
  const backgroundGradient = typeMap[type]?.gradient || "linear-gradient(135deg, #c03354, rgb(243, 70, 70))";

  return (
    <Styled.Card $customSpacing={!isLastItem}>
      <Styled.NotificationTypeBox style={{ background: backgroundGradient }}>
        <Styled.IsNew $visible={isNew} />
        <Styled.TypeIconContainer>
          <BaseIcon name={iconName} size={28} color="white" />
        </Styled.TypeIconContainer>
      </Styled.NotificationTypeBox>

      <Styled.NotificationInfoBox>
        <Styled.Header>
          <Styled.IconContainer />
          <Styled.HeaderText>
            <Styled.Title>{title}</Styled.Title>
            <Date>{createdAt ? formatHourFromISOString(createdAt) : ""}</Date>
          </Styled.HeaderText>
        </Styled.Header>

        <Styled.ContentContainer>
          <Styled.Message>{message}</Styled.Message>
        </Styled.ContentContainer>
      </Styled.NotificationInfoBox>
    </Styled.Card>
  );
};

export default NotificationCard;