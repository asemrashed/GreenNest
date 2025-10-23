import React, { use } from 'react';
import PlantCard from './PlantCard';
import ContextProvider from '../../context/contextProvider';

const plantsPromise = fetch('/plants.json').then((res)=> res.json())

const DisplayPlants = () => {
    const plants = use(plantsPromise);
    return (
        <div className='max-w-[1440px] mx-auto py-5 md:py-15'>
            <h1 className='text-2xl md:text-4xl font-semibold text-center mb-15'>Top Rated Indoor Plants</h1>
            <div className='w-full md:px-5 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-6'>
                {plants.map(plant => <PlantCard key={plant.plantId} plant={plant}/>)}
            </div>
        </div>
    );
};

export default DisplayPlants;