import React from 'react';
import PricingFeature from './PricingFeature';

const PricingCard = ({ pricing }) => {
    console.log(pricing);

    const { name, price, description, features } = pricing;

    return (
        <div className='border rounded-md bg-gray-600 h-min'>
            {/* header */}
            <div className='p-4'>
                <h1 className='font-bold text-4xl text-amber-400'>{name}</h1>
                <h4 className='text-white'>${price}</h4>
            </div>
            {/* body */}
            <div className='bg-gray-200 p-4 rounded-sm h-max space-y-4'>
                <p>{description}</p>
                <div className='text-left'>
                    <h4>Features:</h4>
                    {
                        features.map((feature, index) => <PricingFeature key={index} feature={feature}></PricingFeature>)
                    }
                </div>
            </div>
        </div>
    );
};

export default PricingCard;