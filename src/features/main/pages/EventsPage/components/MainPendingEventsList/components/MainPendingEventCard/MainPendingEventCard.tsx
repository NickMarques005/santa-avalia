import { 
    formatHourFromISOString, 
    formatMonthDayFromISOString, 
    formatWeekDayFromISOString 
} from '@/shared/utils/date/formatDate';

import { BaseIcon } from '@/shared/components/icon/BaseIcon';
import { MainPendingEventCardProps } from './types';

import * as Styled from './MainPendingEventCard.styled';

const MainPendingEventCard = ({
    title,
    date,
    description,
    location
}: MainPendingEventCardProps) => {
    return (
        <Styled.Card>
            <Styled.DateContainer>
                {date && (
                    <>
                        <Styled.Date>{formatMonthDayFromISOString(date)}</Styled.Date>
                        <Styled.Weekday>{formatWeekDayFromISOString(date)}</Styled.Weekday>
                    </>
                )}
            </Styled.DateContainer>

            <Styled.Content>
                <Styled.InfoEvent>
                    <Styled.Title>{title}</Styled.Title>

                    <Styled.SubInfo>
                        {description && <Styled.Description>{description}</Styled.Description>}

                        {(location || date) && (
                            <Styled.MetaInfo>
                                {date && (
                                    <Styled.InfoRow>
                                        <BaseIcon name="FaCalendarDays" size={16} color="#939393" />
                                        <Styled.InfoText>{formatHourFromISOString(date)}</Styled.InfoText>
                                    </Styled.InfoRow>
                                )}

                                <Styled.InfoRow>
                                    <BaseIcon name="FaLocationDot" size={16} color="#939393" />
                                    <Styled.InfoText>{location || 'Escolha um local'}</Styled.InfoText>
                                </Styled.InfoRow>
                            </Styled.MetaInfo>
                        )}
                    </Styled.SubInfo>
                </Styled.InfoEvent>

                <Styled.Actions>
                    <Styled.ViewButton>Visualizar Evento</Styled.ViewButton>
                </Styled.Actions>
            </Styled.Content>
        </Styled.Card>
    );
};

export default MainPendingEventCard;
