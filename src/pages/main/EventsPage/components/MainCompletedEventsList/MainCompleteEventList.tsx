import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, A11y, EffectCube } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";

import { MainCompletedEventListProps } from "./types";
import * as Styled from "./MainCompleteEventList.styled";
import { MainCompletedEventCard } from "./components/MainCompletedEventCard";

const MainCompletedEventList = ({ events }: MainCompletedEventListProps) => {
    return (
        <Styled.Container>
            <Swiper
                modules={[Navigation, Pagination, A11y, EffectCube]}
                spaceBetween={24}
                navigation
                pagination={{ clickable: true }}
                breakpoints={{
                    0: {
                        slidesPerView: 1,
                        spaceBetween: 12,
                    },
                    769: {
                        slidesPerView: 1,
                        spaceBetween: 18,
                    },
                    1201: {
                        slidesPerView: 1,
                        spaceBetween: 24,
                    },
                }}
                style={{
                    paddingInline: 25
                }}
            >
                {events.map((event) => (
                    <SwiperSlide key={event._id}>
                        <Styled.Slide>
                            <MainCompletedEventCard event={event} />
                        </Styled.Slide>
                    </SwiperSlide>
                ))}
            </Swiper>
        </Styled.Container>
    );
};

export default MainCompletedEventList;
