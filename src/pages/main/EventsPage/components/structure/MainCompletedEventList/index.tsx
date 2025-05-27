import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, A11y, EffectCube } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";

import styles from './mainCompletedEventList.module.css';
import { AcademicStructure } from "@/types/features/event/EventTypes";
import MainCompletedEventCard from "../MainCompletedEventCard";

interface MainCompletedEventListProps {
    events: AcademicStructure[];
}

const MainCompletedEventList = ({ events }: MainCompletedEventListProps) => {
    return (
        <div className={styles.container}>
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
            >
                {events.map((event) => (
                    <SwiperSlide key={event.id} className={styles.slide}>
                        <MainCompletedEventCard event={event} />
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default MainCompletedEventList;
