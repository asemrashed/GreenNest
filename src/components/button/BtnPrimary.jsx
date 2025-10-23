import React from 'react';

const BtnPrimary = ({value}) => {
    return (
        <button className='btn btn-sm md:btn-md text-white border-0 bg-primary hover:bg-secondary hover:text-primary'>
            {value}
        </button>
    );
};

export default BtnPrimary;