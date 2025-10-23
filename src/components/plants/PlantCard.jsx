import React from "react";
import BtnSecondary from "../button/BtnSecondary";
import star from "../../assets/star.png";

const PlantCard = ({ plant}) => {
  const {plantName, price, rating, image} = plant
  return (
    <div className="card card-sm shadow-sm bg-white cursor-pointer hover:-translate-y-1.5 transition duration-200">
      <div className="card-body">
        <figure>
          <img src={image} alt="image" className="rounded-md w-full h-50 object-cover " />
        </figure>
        <p className="text-lg md:text-2xl font-semibold">{plantName}</p>
        <div className="flex items-center justify-between">
          <p className="text-lg md:text-xl font-semibold">${price}</p>
          <div className="flex gap-2 items-center">
            <div className="flex items-center gap-1">
              {Array.from({length: 5}).map((_, i)=>(
                <img
                key={i}
                src={star}
                alt="star"
                className={`w-4 md:w-5 h-4 md:h-5 ${i<rating? 'opecity-100':'opacity-30'}`}
              />
              ))} 
            </div>
            <p>{rating}</p>
          </div>
        </div>
        <BtnSecondary value={"View Details"} />
      </div>
    </div>
  );
};

export default PlantCard;
