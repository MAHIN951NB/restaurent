import React from 'react';
import FoodCarousel from '../../Progress/SplideCorausal';

const Corausel = ({data}) => {
    return (
        <div className='w-[80%] m-auto'>
        
            <FoodCarousel data={data}></FoodCarousel>
        </div>
    );
};

export default Corausel;