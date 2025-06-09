import { BaseIcon } from "@/shared-components/icon/BaseIcon";
import { MyEventCardListTypeProps } from "./types";

import * as Styled from "./component.styled";
import { BaseDivider } from "@/shared-components/divider/BaseDivider";

const MyEventCardListType = ({ event }: MyEventCardListTypeProps) => {
    const hasValidImage = !!event.image && event.image.trim() !== "";

    return (
        <Styled.CardHorizontal isDraft={!event.isPublished}>
            <Styled.CardImageSection>
                <Styled.ImageOverlay>
                    {hasValidImage ? (
                        <Styled.EventImage src={event.image} alt={event.name} />
                    ) : (
                        <Styled.PlaceholderIconContainer>
                            <BaseIcon
                                name={event.isPublished ? "FaCalendar" : "FaPenToSquare"}
                                size={24}
                                color={event.isPublished ? "#fff" : "#feecec"}
                            />
                        </Styled.PlaceholderIconContainer>
                    )}
                </Styled.ImageOverlay>
            </Styled.CardImageSection>

            <Styled.CardContent>
                <Styled.HeaderRow>
                    <Styled.NameTitle>{event.name}</Styled.NameTitle>
                    <BaseIcon name="FaEllipsisVertical" hasHover size={18} color="#555" />
                </Styled.HeaderRow>

                <Styled.Description>{event.description || "Adicione uma descrição"}</Styled.Description>

                <BaseDivider />

                <Styled.InfoRows>
                    <Styled.InfoRow>
                        <BaseIcon name="FaCalendarDays" size={16} color="#939393" />
                        <Styled.InfoText>
                            {event.startDate
                                ? new Date(event.startDate).toLocaleDateString()
                                : "Escolha uma data"}
                        </Styled.InfoText>
                    </Styled.InfoRow>

                    <Styled.InfoRow>
                        <BaseIcon name="FaLocationDot" size={16} color="#939393" />
                        <Styled.InfoText>{event.location || "Escolha um local"}</Styled.InfoText>
                    </Styled.InfoRow>
                </Styled.InfoRows>

                <BaseDivider />

                <Styled.MembersContainer>
                    <BaseIcon name="FaUsers" size={16} color="#939393" />
                    <Styled.MembersText>
                        {event.members.length} membro{event.members.length !== 1 ? "s" : ""} participando
                    </Styled.MembersText>
                </Styled.MembersContainer>

                <Styled.Button>
                    {event.isPublished ? (
                        "Ver Detalhes"
                    ) : (
                        <>
                            <BaseIcon name="FaPencil" size={16} color="#f7f7f7" />
                            Editar
                        </>
                    )}
                </Styled.Button>
            </Styled.CardContent>
        </Styled.CardHorizontal>
    );
};

export default MyEventCardListType;
