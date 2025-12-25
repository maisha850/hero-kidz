import ProductSkeleton from '@/Componants/skeleton/ProductSkeleton';
import React from 'react';

const loading = () => {
    return (
        <div className='grid md:grid-cols-3 gap-8'>
            {
                [...Array(8)].map((_,i)=><ProductSkeleton key={i}></ProductSkeleton>)
            }
        </div>
    );
};

export default loading;