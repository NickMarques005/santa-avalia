import React from 'react';
import { BaseIcon } from '@/shared/components/icon/BaseIcon';
import images from '@/shared/utils/ui/images/images';

import * as Styled from './CurrentEventSection.styled';
import { CurrentEventSectionProps } from './types';

const CurrentEventSection: React.FC<CurrentEventSectionProps> = ({
    eventName,
    eventPeriod,
    eventStatus,
    eventImage,
}) => {
    return (
        <Styled.CurrentEventContainer>
            <Styled.CurrentEventContent>
                <Styled.EventName>{eventName}</Styled.EventName>
                <Styled.EventInfoRow>
                    <BaseIcon name="FaCalendar" size={18} color="#eeeeee" />
                    <span>{eventPeriod}</span>
                </Styled.EventInfoRow>
                <Styled.EventInfoRow>
                    <BaseIcon name="FaClock" size={18} color="#eeeeee" />
                    <span>Status: {eventStatus}</span>
                </Styled.EventInfoRow>
                <Styled.EventButtonGroup>
                    <Styled.OutlineButton>Ver Detalhes do Evento</Styled.OutlineButton>
                    <Styled.PrimaryButton>Ir para Avaliações</Styled.PrimaryButton>
                </Styled.EventButtonGroup>
            </Styled.CurrentEventContent>

            <Styled.CurrentEventImageContainer>
                {eventImage ? (
                    <Styled.EventImage src={eventImage} alt="Imagem do Evento" />
                ) : (
                    <Styled.EventIconImage
                        src={images.event_images.logo.santaavalia_event_icon_white}
                        alt="logo-event-icon"
                    />
                )}
            </Styled.CurrentEventImageContainer>
        </Styled.CurrentEventContainer>
    );
};

export default CurrentEventSection;
