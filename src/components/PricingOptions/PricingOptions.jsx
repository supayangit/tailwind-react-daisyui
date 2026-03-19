import React, { use } from 'react';
import PricingCard from './PricingCard';
import DaisyPricing from './DaisyPricing/DaisyPricing';

const PricingOptions = ({pricingPromise}) => {
    const pricingData = use(pricingPromise);

    console.log(pricingData);

    return (
        <div className='mt-10 space-y-4'>
            <h1 className='text-5xl'>Get Our Membership</h1>
            <div className='grid md:grid-cols-3 gap-4'>
                {/* {
                    pricingData.map(pricing =>
                    <PricingCard
                        key={pricing.id}
                        pricing={pricing}></PricingCard>)
                }  */}

                {
                    pricingData.map(pricing=> <DaisyPricing
                    key={pricing.id}
                    pricing={pricing}
                    >
                    </DaisyPricing>)
                }
            </div>
        </div>
    );
};

export default PricingOptions;