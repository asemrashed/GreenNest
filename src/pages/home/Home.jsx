import React from 'react';
import HeroSwiper from '../../components/hero/Swiper';
import DisplayPlants from '../../components/plants/DisplayPlants';
import Tips from '../../components/tips/Tips';
import Experts from '../../components/experts/Experts';

const Home = () => {
    return (
        <div className="bg-base-200 flex flex-col">
            <HeroSwiper/>
            <DisplayPlants/>
            <Tips/>
            <Experts/>
        </div>
    );
};

export default Home;