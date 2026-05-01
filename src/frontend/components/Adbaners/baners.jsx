import React from 'react';
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";

import { Navigation } from "swiper/modules";

import f1 from '/f1.jpg';
import f2 from '/f2.jpg';
import f3 from '/f3.jpg';
import f4 from '/f4.webp';

const Baners = (props) => {
  return (
    <div className='w-full p-0'>
<Swiper
        slidesPerView={props.items}
        spaceBetween={20}
        grabCursor={true}
        navigation={true}
        autoplay={{ delay: 2000, disableOnInteraction: false }}
        breakpoints={{
          320: { slidesPerView: 1, spaceBetween: 10 },
          480: { slidesPerView: 2, spaceBetween: 15 },
          640: { slidesPerView: 3, spaceBetween: 15 },
          1024: { slidesPerView: 4, spaceBetween: 20 },
        }}
        modules={[Navigation]}
        className="mySwiper"
      >
<SwiperSlide>
          <img src={f1} alt="Banner 1" style={{ width: '100%', height: 'auto', objectFit: 'contain' }} />
        </SwiperSlide>
        <SwiperSlide>
          <img src={f2} alt="Banner 2" style={{ width: '100%', height: 'auto', objectFit: 'contain' }} />
        </SwiperSlide>
        <SwiperSlide>
          <img src={f3} alt="Banner 3" style={{ width: '100%', height: 'auto', objectFit: 'contain' }} />
        </SwiperSlide>
        <SwiperSlide>
          <img src={f4} alt="Banner 4" style={{ width: '100%', height: 'auto', objectFit: 'contain' }} />
        </SwiperSlide>
        <SwiperSlide>
          <img src={f4} alt="Banner 5" style={{ width: '100%', height: 'auto', objectFit: 'contain' }} />
        </SwiperSlide>
        <SwiperSlide>
          <img src={f4} alt="Banner 6" style={{ width: '100%', height: 'auto', objectFit: 'contain' }} />
        </SwiperSlide>
        <SwiperSlide>
          <img src={f4} alt="Banner 7" style={{ width: '100%', height: 'auto', objectFit: 'contain' }} />
        </SwiperSlide>
        <SwiperSlide>
          <img src={f4} alt="Banner 8" style={{ width: '100%', height: 'auto', objectFit: 'contain' }} />
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Baners;
