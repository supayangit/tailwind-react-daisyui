import React from 'react';
import PricingFeature from './PricingFeature';

const PricingCard = ({ pricing }) => {
    console.log(pricing);

    const { name, price, description, features } = pricing;

    return (
        <div className='border rounded-md bg-gray-600 h-min p-4 space-y-4'>
            {/* header */}
            <div className='p-4 space-y-3'>
                <h1 className='font-bold text-4xl text-white'>{name}</h1>
                <h4 className='text-white'>${price}</h4>
            </div>
            {/* body */}
            <div className='bg-gray-200 p-4 rounded-sm h-max space-y-4'>
                <p>{description}</p>
                <div className='text-left'>
                    <h4 className='mb-2'>Features:</h4>
                    {
                        features.map((feature, index) => <PricingFeature key={index} feature={feature}></PricingFeature>)
                    }
                </div>
            </div>
            <button class="btn btn-neutral w-full">Subscribe</button>
        </div>
    );
};

export default PricingCard;