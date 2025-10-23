import React from 'react';

const BtnSecondary = ({value}) => {
    return (
        <button className='btn btn-sm md:btn-md border-0 bg-secondary hover:bg-primary text-primary hover:text-white'>
            {value}
        </button>
    );
};

export default BtnSecondary;