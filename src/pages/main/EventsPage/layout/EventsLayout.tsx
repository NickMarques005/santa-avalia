

import { mockEvents } from '@/shared/mocks/overviewMockData';
import { mockCompletedEvents } from '@/shared/mocks/completedEventsMockData';

import * as Styled from './EventsLayout.styled';
import { WaveBackground } from '../../shared-page-structures/background/WaveBackground';
import { BaseDivider } from '@/shared/components/divider/BaseDivider';
import { MainCompletedEventList } from '../components/MainCompletedEventsList';
import { MainPendingEventsList } from '../components/MainPendingEventsList';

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
