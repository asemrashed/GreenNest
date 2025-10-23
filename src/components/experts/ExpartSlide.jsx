import React, { use } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, EffectCoverflow } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import BtnPrimary from "../button/BtnPrimary";

const expertsPromise = fetch('/experts.json').then(res => res.json())

const ExpartSlide = () => {
    const experts = use(expertsPromise)
    console.log(experts)
  return (
    <div className="">
      <Swiper
        effect={'coverflow'}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={'auto'}
        coverflowEffect={{
          rotate: 50,
          stretch: 0,
          depth: 100,
          modifier: 1,
          slideShadows: true,
        }}
        pagination={{ clickable: true }}
        className=""
        modules={[Pagination, EffectCoverflow]}
      >
        {experts.map(expert => { 
            const {id, name, imageUrl, specialization} = expert
          return (
            <SwiperSlide
              key={id}
              className="max-w-1/2 flex items-center justify-center"
            >
              <div className="w-full h-90 md:h-70 card card-side flex flex-col md:flex-row bg-white/60 shadow-sm">
                <figure className="w-full md:w-2/5 h-full rounded-b-none md:rounded-b-md rounded-tr-md md:rounded-tr-none">
                  <img
                    src={imageUrl}
                    alt={name}
                    className="h-full object-cover"
                  />
                </figure>
                <div className="flex flex-col h-full items-center md:items-start justify-center gap-3 md:gap-5 p-3 md:p-7">
                  <h2 className="card-title text-lg md:text-2xl">
                    {name}
                  </h2>
                  <h2 className="text-md md:text-xl text-center md:text-left">
                   {specialization}
                  </h2>
                  <div className="card-actions justify-end">
                    <BtnPrimary value={"Contact"} />
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ); 
        })} 
      </Swiper>

      <style>{`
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

export default ExpartSlide;
