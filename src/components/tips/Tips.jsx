import React, { use } from 'react';
import BtnSecondary from '../button/BtnSecondary';

const tipsPromise = fetch('/tips.json').then(res=> res.json())

const Tips = () => {
    const tips = use(tipsPromise)
    return (
        <div className='w-full bg-base-300 py-5 md:py-15'>
            <div className="flex flex-col max-w-1440 mx-auto px-5 md:px-5 gap-4 md:gap-15">
                <h1 className='text-2xl md:text-4xl font-semibold text-center text-white'>Indoor Plantation Tips</h1>
                {tips.map((tip, index) =>(
                    <div key={tip.id} 
                    className={`flex items-center w-full h-60 md:h-90 md:px-0 gap-2 md:gap-4
                    ${index % 2 === 0 ? 'flex-row':'flex-row-reverse'} relative hover:bg-white transition-l-r duration-300 rounded-md  text-white! hover:text-primary!
                    `}>
                        <img src={tip.imgUrl} alt={tip.heading} className="w-full md:w-1/2 h-full rounded-md object-cover absolute top-0 left-0 md:static" />
                        <div className="w-10/11 md:w-1/2 z-2 bg-black/60 md:bg-base-300/0 rounded-md mx-auto md:mx-0 px-4 py-2 md:px-10 flex flex-col gap-2 md:gap-4 items-center">
                            <h2 className="text-xl md:text-3xl ">{tip.heading}</h2>
                            <p className="text-sm md:text-lg">{tip.tips}</p>
                            <div>
                                <BtnSecondary value={'Learn More'}/>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Tips;