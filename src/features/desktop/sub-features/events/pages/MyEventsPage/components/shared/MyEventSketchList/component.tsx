import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import styles from "./MySketchEventList.module.scss";
import { MySketchEventListProps } from "./types";
import { MySketchEventCard } from "../MySketchEventCard";

const MySketchEventList = ({ events, onEdit }: MySketchEventListProps) => {
  const sketchEvents = events.filter((e) => !e.isPublished);

  if (sketchEvents.length === 0) {
    return <p className={styles.emptyMessage}>Nenhum rascunho encontrado.</p>;
  }

  return (
    <div className={styles.mySketchEventListContainer}>
      <Swiper
        spaceBetween={20}
        slidesPerView="auto"
        navigation
        pagination={{ clickable: true }}
        modules={[Navigation, Pagination]}
      >
        {sketchEvents.map((event) => (
          <SwiperSlide key={event._id} className="swiper-slide">
            <div className={styles.slide}>
              <MySketchEventCard event={event} onEdit={onEdit} />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default MySketchEventList;
