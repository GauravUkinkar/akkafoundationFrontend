import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import "../styles/ourworkcarousel.scss"
const Ourworkcarousel = () => {
  return (
    <div className='ourwork-carousel-container'>
      <Swiper 
        pagination={true} modules={[Pagination]}  className="mySwiper">
        <SwiperSlide className='slide slidework1'>

        </SwiperSlide >
        <SwiperSlide className='slide slidework2'>

        </SwiperSlide>
        <SwiperSlide className='slide slidework3'>

        </SwiperSlide>
        <SwiperSlide className='slide slidework4'>

        </SwiperSlide>
        <SwiperSlide className='slide slidework5'>

        </SwiperSlide>
      </Swiper>
    </div>
  )
}

export default Ourworkcarousel