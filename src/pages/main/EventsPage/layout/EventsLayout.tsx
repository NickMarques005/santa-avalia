

import { mockEvents } from '@/mocks/overviewMockData';
import { mockCompletedEvents } from '@/mocks/completedEventsMockData';

import * as Styled from './EventsLayout.styled';
import { WaveBackground } from '../../shared-page-structures/background/WaveBackground';
import { BaseDivider } from '@/shared-components/divider/BaseDivider';
import MainPendingEventsList from '../components/MainPendingEventsList';
import MainCompletedEventList from '../components/MainCompletedEventsList';

export const EventsLayout = () => {
    return (
        <Styled.MainContainer>
            <Styled.Wrapper>
                <WaveBackground topOffset={'26rem'} />
            </Styled.Wrapper>

            <Styled.ContentContainer>
                <Styled.PendingEventsCard>
                    <Styled.TitleContainer>
                        <h2>Eventos Pendentes</h2>
                    </Styled.TitleContainer>
                    <BaseDivider />
                    <MainPendingEventsList events={mockEvents} />
                </Styled.PendingEventsCard>

                <Styled.EventCompletedContainer>
                    <Styled.CompletedEventsTitleContainer>
                        <h2>Últimos Eventos Concluídos</h2>
                    </Styled.CompletedEventsTitleContainer>
                    <BaseDivider />
                    <MainCompletedEventList events={mockCompletedEvents} />
                </Styled.EventCompletedContainer>
            </Styled.ContentContainer>
        </Styled.MainContainer>
    );
};
