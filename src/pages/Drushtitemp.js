import React from "react";
import "../styles/drushtitemp.scss";
import PageTop from "../components/PageTop";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import CountUp from "react-countup";
import HeroCard from "../components/HeroCard";
import drushtiimg from '../Img/gallery-page/34.jpg'
const Drushtitemp = () => {
  return (
    <>
      <PageTop text="Drushti Abhiyan" url={'drushtiimg'} />
      <HeroCard
        align="row"
        url="https://images.unsplash.com/photo-1701528997210-2e29c5a52fec?q=80&w=1964&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        desc="Lorem ipsum dolor sit amet consectetur, adipisicing elit. Laudantium delectus at harum aliquam architecto veniam nihil consequatur explicabo aspernatur itaque ipsam atque unde nam omnis enim hic, modi iste accusantium?"
        span="span"
        title="mytitle"
      />

      <div className="counter-parent parent">
        <div className="counter-container small-container">
          <h2>
            Lorem ipsum<span>dolor sit.</span>{" "}
          </h2>
          <div className="counter_wrapper">
            <div className="Counter_top">
              <div className="group1">
                <CountUp end={40} duration={32} />
                <p className="Counter_p">{"villages"}</p>
                <span className="Counter_sufix">{} </span>
              </div>
              <div className="group2">
                <CountUp end={10605} duration={32} />
                <p className="Counter_p">{"Eye Checkups"}</p>
                <span className="Counter_sufix">{} </span>
              </div>
              <div className="group3">
                <CountUp end={3399} duration={32} />
                <p className="Counter_p">{"Free Spectacles"}</p>
                <span className="Counter_sufix">{} </span>
              </div>
              <div className="group4">
                <CountUp end={720} duration={32} />
                <p className="Counter_p">{"Cataract Surgeries"}</p>
                <span className="Counter_sufix">{} </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="drushti-slider parent">
        <div className="drushtislider-container container-small">
          <h2>
            {" "}
            Featured <span>Images</span>
          </h2>
          <div className="slider-box">
            <div className="carousel-container">
              <Swiper
                pagination={true}
                modules={[Pagination]}
                className="mySwiper"
              >
                <SwiperSlide className="slide slideabout6"></SwiperSlide>
                <SwiperSlide className="slide slideabout7"></SwiperSlide>
                <SwiperSlide className="slide slideabout8"></SwiperSlide>
              </Swiper>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Drushtitemp;
