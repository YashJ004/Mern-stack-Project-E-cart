import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/autoplay";
import "./styles.css";

import { Navigation, Autoplay } from "swiper/modules";

import p2 from "/p2.jpg";
import p3 from "/p3.jpg";
import p4 from "/p4.jpg";
import p5 from "/p5.jpg";
import p6 from "/p6.jpg";

const HomeSlider = () => {
  return (
    <div className="slider-container w-full">
      <Swiper
        spaceBetween={20}
        centeredSlides={true}
        grabCursor={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        navigation={true}
        modules={[Navigation, Autoplay]}
        className="mySwiper"
      >
        <SwiperSlide>
          <img src={p2} alt="Slide 2" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={p3} alt="Slide 3" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={p4} alt="Slide 4" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={p5} alt="Slide 5" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={p6} alt="Slide 6" />
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default HomeSlider;
