import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/autoplay";
import BtnPrimary from "../../components/button/BtnPrimary";
// import slider1 from "../../assets/slider1.jpg";
// import slider2 from "../../assets/slider3.jpeg";
import slider3 from "../../assets/slider3.jpg";

const heroSlides = [
  {
    id: 1,
    heading: "Find Peace in Plant Care",
    slogan:
      "Discover mindfulness and reduce stress through nurturing green companions",
    imgUrl: slider3,
  },
  {
    id: 2,
    heading: "Purify Your Air Naturally",
    slogan:
      "Transform your home into a fresh, toxin-free sanctuary with living plants",
    imgUrl: slider3,
  },
  {
    id: 3,
    heading: "Boost Mood with Greenery",
    slogan: "Enhance productivity and happiness by bringing nature indoors",
    imgUrl: slider3,
  },
];

const HeroSwiper = () => {
  return (
    <div className="w-full mx-auto bg-base-200">
      <Swiper
        spaceBetween={50}
        slidesPerView={1}
        navigation
        // autoplay
        speed={'1000'}
        pagination={{ clickable: true }}
        // onSlideChange={() => console.log("slide change")}
        // onSwiper={swiper => console.log(swiper)}
        className="max-w-[1440px] mx-auto h-60 md:h-120" 
        modules={[Navigation, Pagination, Autoplay]}
      >
        {heroSlides.map(slide => {
          return (
            <SwiperSlide key={slide.id} className="max-w-[1440px] h-full relative">
              <div className="absolute inset-0 w-full h-full">
                <img
                  src={slide.imgUrl}
                  alt={slide.heading}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="relative w-11/12 mx-auto h-full flex items-center">
                <div className="w-[90%] mx-auto md:mx-0 md:w-1/2 bg-white/40 bg-opacity-90 p-6 rounded-lg flex flex-col items-center md:items-start gap-2 md:gap-4">
                  <h1 className="text-xl md:text-4xl font-bold text-primary">
                    {slide.heading}
                  </h1>
                  <p className="text-sm md:text-xl font-bold text-primary">
                    {slide.slogan}
                  </p>
                  <div>
                    <BtnPrimary value={"Learn more..."} />
                  </div>
                </div>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>

      <style>{`
        .swiper-button-next,
        .swiper-button-prev {
          color: #092604 !important;
          background-color: #c3dbc3c2;
          padding: 10px;
        }
        .swiper-pagination-bullet {
          background: #092604 !important;
        }
        .swiper-pagination-bullet-active {
          background: #092604 !important;
        }
      `}</style>
    </div>
  );
};

export default HeroSwiper;
