import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import * as Styled from "./component.styled";
import { MySketchEventListProps } from "./types";
import { MySketchEventCard } from "../MySketchEventCard";

const MySketchEventList = ({ events, onEdit }: MySketchEventListProps) => {
  const sketchEvents = events.filter((e) => !e.isPublished);

  if (sketchEvents.length === 0) {
    return <Styled.EmptyMessage>Nenhum rascunho encontrado.</Styled.EmptyMessage>;
  }

  return (
    <Styled.MySketchEventListContainer>
      <Swiper
        spaceBetween={20}
        slidesPerView="auto"
        navigation
        pagination={{ clickable: true }}
        modules={[Navigation, Pagination]}
      >
        {sketchEvents.map((event) => (
          <SwiperSlide key={event._id} className="swiper-slide">
            <Styled.Slide>
              <MySketchEventCard event={event} onEdit={onEdit} />
            </Styled.Slide>
          </SwiperSlide>
        ))}
      </Swiper>
    </Styled.MySketchEventListContainer>
  );
};

export default MySketchEventList;
