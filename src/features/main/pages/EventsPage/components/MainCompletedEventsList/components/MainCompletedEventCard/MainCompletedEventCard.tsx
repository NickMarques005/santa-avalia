import {
    formatDay,
    formatDateRange,
    formatMonthShort,
    formatYear,
} from '@/shared/utils/date/formatDate';

import { BaseIcon } from '@/shared/components/icon/BaseIcon';

import * as Styled from './MainCompletedEventCard.styled';

import { MainCompletedEventCardProps } from './types';
import { BaseDivider } from '@/shared/components/divider/BaseDivider';
import { useBreakpoint } from '@/shared/hooks/ui/useBreakpoint';

const MainCompletedEventCard = ({ event }: MainCompletedEventCardProps) => {
    const breakpoint = useBreakpoint();

    const getIconSize = () => {
        if (breakpoint === 'xs' || breakpoint === 'sm') return 40; // Mobile
        if (breakpoint === 'md') return 50; // Tablet
        return 60; // Desktop
    };

    const smallIconSize = breakpoint === 'xs' || breakpoint === 'sm' ? 14 : 15;

    return (
        <Styled.Card>
            <Styled.DateContainer>
                <Styled.DateYearBox>
                    <span>{formatYear(event.startDate)}</span>
                </Styled.DateYearBox>
                <p>{formatMonthShort(event.startDate)}</p>
                <BaseDivider />
                <span>{formatDay(event.startDate)}</span>
            </Styled.DateContainer>

            <Styled.EventWrapper>
                <Styled.ImageWrapper>
                    {event.image ? (
                        <img src={event.image} alt={event.name} />
                    ) : (
                        <Styled.EventIconContainer>
                            <BaseIcon name="FaCalendar" size={getIconSize()} color="#bebcbc" />
                        </Styled.EventIconContainer>
                    )}
                </Styled.ImageWrapper>

                <Styled.Content>
                    <Styled.EventInfoContainer>
                        <Styled.Title>{event.name}</Styled.Title>
                        <p>{event.description}</p>
                    </Styled.EventInfoContainer>

                    <Styled.MetaInfoContainer>
                        <Styled.MetaInfoRow>
                            <BaseIcon name="FaClock" size={smallIconSize} color="#9d9b9b" />
                            <Styled.MetaInfoText>
                                {formatDateRange(event.startDate, event.endDate)}
                            </Styled.MetaInfoText>
                        </Styled.MetaInfoRow>

                        <Styled.MetaInfoRow>
                            <BaseIcon name="FaLocationDot" size={smallIconSize} color="#9d9b9b" />
                            <Styled.MetaInfoText>Ocorreu em: {event.location}</Styled.MetaInfoText>
                        </Styled.MetaInfoRow>

                        <Styled.MetaInfoRow>
                            <BaseIcon name="FaUsers" size={smallIconSize} color="#9d9b9b" />
                            <Styled.MetaInfoText>Participaram 5 avaliadores</Styled.MetaInfoText>
                        </Styled.MetaInfoRow>

                        <Styled.MetaInfoRow>
                            <BaseIcon name="FaClipboardList" size={smallIconSize} color="#9d9b9b" />
                            <Styled.MetaInfoText>Houve o total de 9 projetos avaliados</Styled.MetaInfoText>
                        </Styled.MetaInfoRow>
                    </Styled.MetaInfoContainer>
                </Styled.Content>
            </Styled.EventWrapper>
        </Styled.Card>
    );
};

export default MainCompletedEventCard;
