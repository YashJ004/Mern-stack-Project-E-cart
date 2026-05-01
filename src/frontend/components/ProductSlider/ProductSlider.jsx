import React from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
  
import { Navigation } from "swiper/modules";

const ProductSlider = (props) => {
  // Render products dynamically based on props.products
  return (
    <div className='ProductSlider'>
<Swiper
        slidesPerView={props.items}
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
        className="mySwiper">
            {props.products.map((product) => (
                <SwiperSlide key={product.id}>
                    <div
                        className="cursor-pointer p-2"
                        onClick={() => props.onProductClick && props.onProductClick(product)}
                    >
<img src={product.image} alt={product.name} style={{width: '100%', height: '200px', objectFit: 'contain'}} />
                        <p className="text-center mt-1 text-sm">{product.name}</p>
                        {product.offer && <p className="text-center text-red-500 font-bold">{product.offer}</p>}
                    </div>
                </SwiperSlide>
            ))}
        </Swiper>
        </div>
  )
}

export default ProductSlider;
