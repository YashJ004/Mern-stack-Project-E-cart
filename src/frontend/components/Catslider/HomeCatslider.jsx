import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/pagination';
import './stylecats.css';

import { Navigation } from "swiper/modules";

import s1 from '/s1.png';
import s2 from '/s2.png';
import s3 from '/s3.png';
import s4 from '/s4.png';
import s5 from '/s5.png';

const HomeCatslider = () => {
  return (
    <div className='HomeCatslider'>
      <div className='container'> 
<Swiper
          slidesPerView={5}
          spaceBetween={20}
          grabCursor={true}
          navigation={true}
          breakpoints={{
            320: { slidesPerView: 2, spaceBetween: 10 },
            480: { slidesPerView: 3, spaceBetween: 15 },
            640: { slidesPerView: 4, spaceBetween: 15 },
            1024: { slidesPerView: 5, spaceBetween: 20 },
          }}
          modules={[Navigation]}
          className="mySwiper"
        >
<SwiperSlide>
            <div className="item" style={{ padding: '8px' }}>
              <img src={s1} alt="Slide1" style={{ width: '100%', height: 'auto', objectFit: 'contain' }} />
              <h3>Fashion</h3>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="item" style={{ padding: '8px' }}>
              <img src={s2} alt="Slide2" style={{ width: '100%', height: 'auto', objectFit: 'contain' }} />
              <h3>Electronics</h3>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="item" style={{ padding: '8px' }}>
              <img src={s3} alt="Slide1" style={{ width: '100%', height: 'auto', objectFit: 'contain' }} />
              <h3>Bags</h3>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="item" style={{ padding: '8px' }}>
              <img src={s4} alt="Slide2" style={{ width: '100%', height: 'auto', objectFit: 'contain' }} />
              <h3>Footware</h3>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="item" style={{ padding: '8px' }}>
              <img src={s5} alt="Slide1" style={{ width: '100%', height: 'auto', objectFit: 'contain' }} />
              <h3>Jewellery</h3>
            </div>
          </SwiperSlide>
        </Swiper>
      </div> 
    </div>
  );
};

export default HomeCatslider;
