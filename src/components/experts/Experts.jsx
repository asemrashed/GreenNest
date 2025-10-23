import React from "react";
import BtnPrimary from "../button/BtnPrimary";
import ExpartSlide from "./ExpartSlide";

const Experts = () => {
  return (
    <div
      className={`w-full mx-auto 
        md:bg-[url(https://static.vecteezy.com/system/resources/previews/046/037/757/non_2x/wooden-table-with-plant-background-free-photo.jpeg)] 
        bg-cover bg-[url(https://static.vecteezy.com/system/resources/previews/054/412/971/non_2x/indoor-plant-in-sunlight-with-gentle-rays-illuminating-a-cozy-room-ambience-free-photo.jpeg)] 
        `}
    >  
    
      <div className="max-w-[1440px] mx-auto flex flex-col items-center gap-10 md:gap-20 justify-center px-2 md:px-5 my-10 md:my-15">
        <h1 className="text-2xl md:text-4xl font-semibold text-center bg-white/50 inline-block rounded-md p-5">
            Meet Our Green Experts
        </h1>
        <ExpartSlide/>
      </div>
    </div>
  );
};

export default Experts;
