import { AcademicEventStructure } from "@/types/features/event/event";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import styles from "./styles.module.css";
import MySketchEventCard from "../../shared/MySketchEventCard";

interface MySketchEventListProps {
    events: AcademicEventStructure[];
    onEdit?: (event: AcademicEventStructure) => void;
}

const MySketchEventList = ({ events, onEdit }: MySketchEventListProps) => {
    const sketchEvents = events.filter(e => !e.isPublished);

    if (sketchEvents.length === 0) {
        return <p className={styles.empty}>Nenhum rascunho encontrado.</p>;
    }

    return (
        <div className={styles.sliderContainer}>
            <Swiper
                spaceBetween={20}
                slidesPerView={'auto'}
                navigation
                pagination={{ clickable: true }}
                modules={[Navigation, Pagination]}
            >
                {sketchEvents.map(event => (
                    <SwiperSlide key={event.id} className={styles.slide}>
                        <MySketchEventCard
                            event={event}
                            onEdit={onEdit}
                        />
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default MySketchEventList;